#!/usr/bin/env python3
"""Integrity, WebFS, browser rendering (EN-US & PT-BR), and PowerShell AST verification suite."""

import gzip
import hashlib
import os
import re
import socket
import struct
import subprocess
import tempfile
import threading
import zlib

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ORIG_BIN = os.path.join(ROOT_DIR, "firmware", "original", "MPS47-TP-Link-9.08.47T-0028-846.bin")
NEW_BIN = os.path.join(ROOT_DIR, "firmware", "release", "MPS47-TP-Link-9.08.47T-0028-EN-PTBR-Mod.bin")

FS_BASE = 0x7D258
ORIG_WEB_MAX_END = 0x0B7169


def parse_fs(elf):
    files, ranges = {}, []
    cur_dir = 0
    while True:
        d_abs = FS_BASE + cur_dir
        first_file, next_dir = struct.unpack_from("<II", elf, d_abs)
        d_name = elf[d_abs + 8 : elf.find(b"\x00", d_abs + 8)].decode("latin1")
        cur_file = first_file
        while cur_file:
            f_abs = FS_BASE + cur_file
            data_off, data_len, next_file = struct.unpack_from("<III", elf, f_abs)
            f_name = elf[f_abs + 12 : elf.find(b"\x00", f_abs + 12)].decode("latin1")
            abs_data = FS_BASE + data_off
            assert abs_data + data_len <= ORIG_WEB_MAX_END, f"{f_name} exceeds limit"
            key = f_name if d_name == "." else f"{d_name}/{f_name}"
            files[key] = elf[abs_data : abs_data + data_len]
            ranges.append((abs_data, abs_data + data_len, key))
            cur_file = next_file
        if next_dir == 0:
            break
        cur_dir = next_dir
    ranges.sort()
    for i in range(len(ranges) - 1):
        assert ranges[i][1] <= ranges[i + 1][0], f"Overlap: {ranges[i]} vs {ranges[i + 1]}"
    return files


def verify():
    orig_raw = open(ORIG_BIN, "rb").read()
    new_raw = open(NEW_BIN, "rb").read()

    # 1. XGZ Header
    assert len(new_raw) <= len(orig_raw), "New .bin larger than original!"
    stored_crc, magic, stored_len = struct.unpack_from("<III", new_raw, 0)
    assert magic == 0xB25A4758, f"Bad magic: {hex(magic)}"
    assert stored_len == len(new_raw) - 256, "Payload length mismatch!"
    calc_crc = (~zlib.crc32(new_raw[4:])) & 0xFFFFFFFF
    assert stored_crc == calc_crc, f"CRC mismatch: {hex(stored_crc)} != {hex(calc_crc)}"
    assert new_raw[0x2A:0x40].startswith(b"STR8132-9.08.47.0028"), "Version header altered!"
    print(f"[PASS] XGZ container: len={len(new_raw)}, payload={stored_len}, crc32=0x{stored_crc:08x}")

    # 2. Gzip & ELF diff check
    orig_elf = gzip.decompress(orig_raw[256:])
    new_elf = gzip.decompress(new_raw[256:])
    assert len(new_elf) == len(orig_elf), "Decompressed ELF size mismatch!"
    assert new_raw[256 + 10 : 256 + 19] == b"TEMP.bin\x00", "Gzip member name must be TEMP.bin"

    diffs = [
        i
        for i in range(len(orig_elf))
        if orig_elf[i] != new_elf[i]
        and not ((FS_BASE <= i < ORIG_WEB_MAX_END) or (0x0FCF90 <= i < 0x0FCF99) or (0xFE798 <= i < 0xFE79C))
    ]
    assert not diffs, f"Unexpected ELF diffs: {[hex(x) for x in diffs[:10]]}"
    assert struct.unpack_from("<I", new_elf, 0xFE798)[0] == 0x0FCF90
    assert new_elf[0x0FCF90:0x0FCF99] == b"text/css\x00"
    print("[PASS] ELF binary integrity: 0 unintended diffs across 1,222,272 bytes; text/css MIME verified")

    # 3. WebFS validation
    orig_files = parse_fs(orig_elf)
    new_files = parse_fs(new_elf)
    assert set(new_files.keys()) == set(orig_files.keys()) | {"WINCFG.HTM"}
    for k in orig_files:
        if k.startswith("images/"):
            if k in ("images/TL-PS110U-EN.jpg", "images/TL-PS110U-SC.jpg"):
                assert new_files[k] == orig_files["images/blank.gif"]
            else:
                assert hashlib.sha256(orig_files[k]).digest() == hashlib.sha256(new_files[k]).digest()
    print(f"[PASS] WebFS: all {len(new_files)} files valid and non-overlapping")

    # 4. Simulated 0028 HTTP server + Chrome & Edge headless render checks (default EN-US + PT-BR cookie)
    lmap = {k.lower(): v for k, v in new_files.items()}
    ssi_dummy = {
        "BoxName": "1P_PrintServ930F2C",
        "BoxUpTime": "0:05:12",
        "Version": "9.08.47T 0028 (2013/04/19 17:21:19)",
        "NodeID": "C0-4A-00-93-0F-2C",
        "ALert": "0",
        "Port1MFG": "Hewlett-Packard",
        "Port1MDL": "HP LaserJet Pro P1102w",
        "Port1CMD": "ACL",
        "Port1": "Waiting for job",
        "CurDHCP": "ON",
        "CurIP": "192.168.55.77",
        "CurSubNet": "255.255.255.0",
        "CurGateway": "192.168.55.1",
        "DHCP": "checked",
        "NOTDHCP": "",
        "IP": "192.168.55.77",
        "Subnet": "255.255.255.0",
        "Gateway": "192.168.55.1",
        "SMBWorkGroup": "WORKSHOP",
        "SMBPrint1": "HP_P1102W",
        "ErrorMsg": "1",
        "SMTPIP": "0.0.0.0",
        "SetupPWD": "admin",
        "ConfirmPWD": "admin",
    }

    def render_ssi(body_bytes):
        txt = body_bytes.decode("latin1")
        return re.sub(r'<!--#\s*echo\s+var="([^"]+)"\s*-->', lambda m: ssi_dummy.get(m.group(1), ""), txt).encode("latin1")

    force_cookie = {"lang": None}

    def handle_client(conn):
        try:
            req = conn.recv(4096).decode("latin1", errors="replace")
            path = req.split(" ")[1].lstrip("/").split("?")[0] if " " in req else "SYSTEM.HTM"
            if not path:
                path = "SYSTEM.HTM"
            data = lmap.get(path.lower())
            if data is None:
                conn.sendall(b"HTTP/1.0 404 Not Found\r\nContent-Length: 0\r\n\r\n")
                return
            ext = path.lower().rsplit(".", 1)[-1] if "." in path else ""
            ct = {"htm": "text/html", "gif": "image/gif", "jpg": "image/gif", "css": "text/css"}.get(ext, "text/plain")
            if ext == "htm":
                data = render_ssi(data)
            hdr = (
                "HTTP/1.0 200 OK\r\n"
                "Date: Mon, 24 Sep 2001 18:00:00 GMT\r\n"
                "MIME-version: 1.0\n"
                "Server: ZOT-PS-47/9.8.0028\n"
                "Last-Modified: Thu, 01 Jan 1970 09:24:09 GMT\n"
                "Expires: Sat, 07 Feb 1998 01:50:00 GMT\n"
                "Pragma: no-cache\n"
            )
            if force_cookie["lang"] and ext == "htm":
                hdr += f"Set-Cookie: psLang={force_cookie['lang']}; path=/\n"
            hdr += f"Content-Type: {ct}\n"
            if ext in ("gif", "jpg", "css"):
                hdr += f"Content-Length: {len(data)}\n"
            hdr += "\n"
            conn.sendall(hdr.encode("latin1") + data)
        finally:
            conn.close()

    srv = socket.socket()
    srv.bind(("127.0.0.1", 0))
    port = srv.getsockname()[1]
    srv.listen(32)
    stop = threading.Event()

    def loop():
        while not stop.is_set():
            try:
                srv.settimeout(0.2)
                c, _ = srv.accept()
                threading.Thread(target=handle_client, args=(c,), daemon=True).start()
            except socket.timeout:
                pass

    t = threading.Thread(target=loop)
    t.start()

    pages = [
        "SYSTEM.HTM", "PRINTER.HTM", "TCPIP.HTM", "SMB.HTM",
        "CSYSTEM.HTM", "CTCPIP.HTM", "CSMB.HTM", "DEFAULT.HTM",
        "UPGRADE.HTM", "CFG.HTM", "RESET.HTM", "ERROR.HTM", "WINCFG.HTM"
    ]
    chrome = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
    edge = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"

    try:
        for lang_mode, expected_tab in [(None, "Windows Setup"), ("pt", "Configurar no Windows")]:
            force_cookie["lang"] = lang_mode
            for bname, bpath in [("Chrome", chrome), ("Edge", edge)]:
                if not os.path.exists(bpath):
                    continue
                for pg in pages:
                    r = subprocess.run(
                        [bpath, "--headless", "--disable-gpu", "--virtual-time-budget=2000", "--dump-dom", f"http://127.0.0.1:{port}/{pg}"],
                        capture_output=True, text=True, timeout=15
                    )
                    assert r.returncode == 0, f"{bname} failed on {pg}"
                    dom = r.stdout
                    assert "TL-PS110U v2" in dom
                    assert expected_tab in dom, f"{bname} ({lang_mode or 'en'}) missing '{expected_tab}' on {pg}"
                    assert ">undefined<" not in dom and "undefined" not in re.sub(r"<!--.*?-->", "", dom)
                    assert "[SSI error]" not in dom
                    if pg == "WINCFG.HTM":
                        assert "192.168.55.77" in dom
                print(f"[PASS] {bname} rendered all {len(pages)} pages cleanly (lang={lang_mode or 'en-default'})")

        # 5. Validate generated PowerShell scripts in both languages & protocols via PowerShell AST parser
        wincfg_html = render_ssi(new_files["WINCFG.HTM"]).decode("latin1")
        with tempfile.TemporaryDirectory() as tmpd:
            html_path = os.path.join(tmpd, "wincfg.htm")
            open(html_path, "w", encoding="latin1").write(wincfg_html)
            subprocess.run(
                [
                    "node", "-e",
                    r"""
                    const fs = require('fs');
                    const html = fs.readFileSync(process.argv[1], 'latin1');
                    const start = html.indexOf('function tr(');
                    const end = html.indexOf('</SCRIPT>', start);
                    const code = html.slice(start, end);
                    for (const lang of ['en', 'pt']) {
                      for (const proto of ['RAW', 'LPR']) {
                        const document = {
                          cookie: 'psLang=' + lang,
                          getElementById: (id) => ({ value: id === 'winIp' ? '192.168.55.77' : proto })
                        };
                        const getLang = () => lang;
                        eval(code);
                        for (const v of ['11', '10']) {
                          const ps = buildPsScript(v);
                          if (!ps.includes('192.168.55.77')) throw new Error('Missing IP');
                          fs.writeFileSync(process.argv[2] + `/gen_${lang}_${v}_${proto}.ps1`, ps, 'utf8');
                        }
                        const bat = buildWin7Bat();
                        if (!bat.includes('192.168.55.77')) throw new Error('Missing IP in bat');
                      }
                    }
                    """,
                    html_path,
                    tmpd,
                ],
                check=True,
            )
            ps_check = os.path.join(tmpd, "ast_check.ps1")
            open(ps_check, "w").write(
                f'Get-ChildItem "{tmpd}\\gen_*.ps1" | ForEach-Object {{\n'
                '  $errs = $null\n'
                '  $null = [System.Management.Automation.Language.Parser]::ParseFile($_.FullName, [ref]$null, [ref]$errs)\n'
                '  if ($errs.Count -gt 0) { $errs | ForEach-Object { Write-Error $_ }; exit 1 }\n'
                '}\nWrite-Host "[PASS] PowerShell AST verified all 8 generated .ps1 variants"\n'
            )
            res = subprocess.run(
                ["powershell", "-NoProfile", "-ExecutionPolicy", "Bypass", "-File", ps_check],
                capture_output=True, text=True, check=True
            )
            print(res.stdout.strip())
    finally:
        stop.set()
        t.join(timeout=2)
        srv.close()


if __name__ == "__main__":
    verify()
