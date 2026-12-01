#!/usr/bin/env python3
"""Reproducible firmware builder for TP-Link TL-PS110U v2 (base 9.08.47T-0028)."""

import gzip
import hashlib
import os
import re
import shutil
import struct
import subprocess
import tempfile
import zlib

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ORIG_BIN = os.path.join(ROOT_DIR, "firmware", "original", "MPS47-TP-Link-9.08.47T-0028-846.bin")
OUT_BIN = os.path.join(ROOT_DIR, "firmware", "release", "MPS47-TP-Link-9.08.47T-0028-EN-PTBR-Mod.bin")
WEB_SRC_DIR = os.path.join(ROOT_DIR, "src", "web")

FS_BASE = 0x7D258
ORIG_WEB_MAX_END = 0x0B7169
CSS_MIME_STR_OFF = 0x0FCF90
CSS_MIME_PTR_OFF = 0xFE798

TAB_5_HTML = (
    b'<TD CLASS=BuBlack93x18><A HREF="WINCFG.HTM" CLASS=ActiveLinkG target=_top>'
    b'<Script Language="JavaScript">ShowWinTab();</script></a></TD>'
)


def find_7zip():
    for cand in (
        shutil.which("7z"),
        shutil.which("7za"),
        r"C:\Program Files\7-Zip\7z.exe",
        r"C:\Program Files (x86)\7-Zip\7z.exe",
    ):
        if cand and os.path.exists(cand):
            return cand
    raise FileNotFoundError("7-Zip (7z.exe) is required for optimal gzip compression.")


def load_web_overrides():
    overrides = {}
    for fn in os.listdir(WEB_SRC_DIR):
        raw = open(os.path.join(WEB_SRC_DIR, fn), "rb").read()
        if fn.lower().endswith(".css"):
            txt = raw.decode("latin1")
            txt = re.sub(r"/\*.*?\*/", "", txt, flags=re.S)
            txt = re.sub(r"\s+", " ", txt).strip()
            raw = txt.encode("latin1")
        overrides[fn] = raw
    return overrides


def patch_html(name, raw):
    mod = raw
    if name == "TCPIP.HTM":
        mod = re.sub(
            rb"<!--<TABLE CELLSPACING=0 CELLPADDING=1 BORDER=0 BGCOLOR=#505050 WIDTH=560>.*?Randvousname.*?</TABLE>-->",
            b"",
            mod,
            flags=re.S,
        )
        assert b"Randvous" not in mod, "Failed to strip commented Randvous SSI block"
    elif name == "UPGRADE.HTM":
        mod = mod.replace(
            b'alert("File name is empty !");',
            b'alert(getLang()==="pt" ? "Selecione um arquivo de firmware!" : "Please select a firmware file!");',
        )
    elif name == "CFG.HTM":
        mod = mod.replace(
            b'alert("Please select a file.");',
            b'alert(getLang()==="pt" ? "Selecione um arquivo CFG.bin!" : "Please select a CFG.bin file!");',
        )

    if b"RESET.HTM" in mod and b"<TD WIDTH=93 HEIGHT=18></TD>" in mod:
        pat = rb'(<A HREF="RESET\.HTM"[^>]*>.*?</TD>\s*)<TD WIDTH=93 HEIGHT=18></TD>'
        mod, count = re.subn(pat, rb"\1" + TAB_5_HTML, mod, count=1, flags=re.S | re.I)
        assert count == 1, f"Failed to inject 5th tab into {name}"
    return mod


def parse_original_webfs(elf):
    def read_cstr(off):
        return elf[off : elf.find(b"\x00", off)].decode("latin1")

    dirs = []
    cur_dir = 0
    while True:
        d_abs = FS_BASE + cur_dir
        first_file, next_dir = struct.unpack_from("<II", elf, d_abs)
        d_name = read_cstr(d_abs + 8)
        files = []
        cur_file = first_file
        while cur_file:
            f_abs = FS_BASE + cur_file
            data_off, data_len, next_file = struct.unpack_from("<III", elf, f_abs)
            f_name = read_cstr(f_abs + 12)
            abs_data = FS_BASE + data_off
            files.append((f_name, bytes(elf[abs_data : abs_data + data_len])))
            cur_file = next_file
        dirs.append((d_name, d_abs, files))
        if next_dir == 0:
            break
        cur_dir = next_dir
    return dirs


def build():
    orig_bin = open(ORIG_BIN, "rb").read()
    elf = bytearray(gzip.decompress(orig_bin[256:]))

    # 1. Patch .css Content-Type pointer in MIME table (text/plain -> text/css)
    assert elf[0x0FCF8C:0x0FCF9C] == b"\x00" * 16, "Target .rodata padding is not zeroed"
    assert struct.unpack_from("<I", elf, CSS_MIME_PTR_OFF)[0] == 0xFDC3C, "Unexpected MIME table pointer"
    elf[CSS_MIME_STR_OFF : CSS_MIME_STR_OFF + 9] = b"text/css\x00"
    struct.pack_into("<I", elf, CSS_MIME_PTR_OFF, CSS_MIME_STR_OFF)

    # 2. Parse original WebFS and merge overrides + WINCFG.HTM
    dirs = parse_original_webfs(elf)
    overrides = load_web_overrides()

    _, root_d_abs, root_files = dirs[0]
    assert not any(n == "WINCFG.HTM" for n, _ in root_files)
    root_files.append(("WINCFG.HTM", overrides["WINCFG.HTM"]))

    # Clear original WebFS data/entries region after directory headers
    elf[0x7D271:ORIG_WEB_MAX_END] = b"\x00" * (ORIG_WEB_MAX_END - 0x7D271)

    # 3. Rebuild root directory entries & payloads
    root_dir_start = 0x7D271
    struct.pack_into("<I", elf, root_d_abs, root_dir_start - FS_BASE)

    root_meta = []
    cur = root_dir_start
    for idx, (f_name, orig_bytes) in enumerate(root_files):
        name_b = f_name.encode("latin1") + b"\x00"
        entry_sz = 12 + len(name_b)
        nxt_off = (cur + entry_sz - FS_BASE) if idx < len(root_files) - 1 else 0
        if f_name in overrides:
            payload = overrides[f_name]
        elif f_name.upper().endswith(".HTM"):
            payload = patch_html(f_name, orig_bytes)
        else:
            payload = orig_bytes
        root_meta.append((cur, name_b, nxt_off, payload))
        cur += entry_sz

    write_ptr = cur
    for entry_abs, name_b, nxt_off, payload in root_meta:
        elf[write_ptr : write_ptr + len(payload)] = payload
        struct.pack_into("<III", elf, entry_abs, write_ptr - FS_BASE, len(payload), nxt_off)
        elf[entry_abs + 12 : entry_abs + 12 + len(name_b)] = name_b
        write_ptr += len(payload)

    # 4. Rebuild images directory entries & payloads (replace unused banner JPEGs with blank.gif)
    _, img_d_abs, img_files = dirs[1]
    img_dir_start = write_ptr
    struct.pack_into("<I", elf, img_d_abs, img_dir_start - FS_BASE)
    blank_gif = next(b for n, b in img_files if n == "blank.gif")

    img_meta = []
    cur = img_dir_start
    for idx, (f_name, orig_bytes) in enumerate(img_files):
        name_b = f_name.encode("latin1") + b"\x00"
        entry_sz = 12 + len(name_b)
        nxt_off = (cur + entry_sz - FS_BASE) if idx < len(img_files) - 1 else 0
        payload = blank_gif if f_name in ("TL-PS110U-EN.jpg", "TL-PS110U-SC.jpg") else orig_bytes
        img_meta.append((cur, name_b, nxt_off, payload))
        cur += entry_sz

    write_ptr = cur
    for entry_abs, name_b, nxt_off, payload in img_meta:
        elf[write_ptr : write_ptr + len(payload)] = payload
        struct.pack_into("<III", elf, entry_abs, write_ptr - FS_BASE, len(payload), nxt_off)
        elf[entry_abs + 12 : entry_abs + 12 + len(name_b)] = name_b
        write_ptr += len(payload)

    assert write_ptr <= ORIG_WEB_MAX_END, f"WebFS overflowed by {write_ptr - ORIG_WEB_MAX_END} bytes"
    print(f"WebFS end: 0x{write_ptr:06x} (orig 0x{ORIG_WEB_MAX_END:06x}, {write_ptr - ORIG_WEB_MAX_END:+d} bytes)")

    # 5. Compress TEMP.bin via 7-Zip gzip (-mx=9) and rebuild XGZ header with ~crc32
    seven_zip = find_7zip()
    with tempfile.TemporaryDirectory() as tmpd:
        temp_elf = os.path.join(tmpd, "TEMP.bin")
        temp_gz = os.path.join(tmpd, "TEMP.bin.gz")
        with open(temp_elf, "wb") as tf:
            tf.write(elf)
        subprocess.run([seven_zip, "a", "-tgzip", "-mx=9", temp_gz, temp_elf], capture_output=True, text=True, check=True)
        gz_bytes = open(temp_gz, "rb").read()

    hdr = bytearray(orig_bin[:256])
    struct.pack_into("<I", hdr, 0x08, len(gz_bytes))
    crc = (~zlib.crc32(bytes(hdr[4:]) + gz_bytes)) & 0xFFFFFFFF
    struct.pack_into("<I", hdr, 0x00, crc)
    final_bin = bytes(hdr) + gz_bytes

    assert len(final_bin) <= len(orig_bin), f"Output .bin exceeds original size by {len(final_bin) - len(orig_bin)} bytes"
    os.makedirs(os.path.dirname(OUT_BIN), exist_ok=True)
    with open(OUT_BIN, "wb") as out_f:
        out_f.write(final_bin)

    print(f"Built {OUT_BIN}")
    print(f"Size: {len(final_bin)} bytes (orig {len(orig_bin)}, {len(final_bin) - len(orig_bin):+d} bytes)")
    print(f"XGZ CRC32: 0x{crc:08x}")
    print(f"SHA256: {hashlib.sha256(final_bin).hexdigest()}")


if __name__ == "__main__":
    build()
