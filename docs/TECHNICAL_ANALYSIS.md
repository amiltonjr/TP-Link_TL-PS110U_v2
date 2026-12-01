# Technical Analysis & Reverse Engineering Notes

This document summarizes the binary layout, HTTP server bug analysis, and firmware verification checks used to safely customize the **TP-Link TL-PS110U v2** (`ZOT-PS-47`, Star Semiconductor `STR8132` ARM922T, ThreadX RTOS).

## 1. XGZ Firmware Container Format

Both official TP-Link V2 firmware images (`9.08.47T-0017` and `9.08.47T-0028`) share the exact same 256-byte `XGZ` header followed by a gzip-compressed ARM32 ELF executable named `TEMP.bin`:

| Offset | Size | Description |
|---|---|---|
| `0x00` | 4 bytes | Little-endian bitwise-inverted CRC-32 (`~zlib.crc32(data[4:]) & 0xffffffff`) |
| `0x04` | 4 bytes | Magic bytes `58 47 5A B2` (`"XGZ\xb2"`) |
| `0x08` | 4 bytes | Little-endian byte length of the gzip payload (`len(file) - 256`) |
| `0x20` | 8 bytes | Version/build integers (e.g. `0x722f0809`, build `759` in `0017`, `846` in `0028`) |
| `0x28` | 2 bytes | Firmware revision (`0x0011` = 17, `0x001c` = 28) |
| `0x2A` | ASCII | Identification string (`STR8132-9.08.47.0028.00000846r-2013/04/19 17:21:19`) |
| `0x100` | variable | Gzip stream (`TEMP.bin`, 7-Zip deflate `-mx=9`, OS byte `0x0B`) |

Verified checksum values:
- `MPS47-TP-Link-9.08.47T-0017-759.bin`: `0xef7684bd`
- `MPS47-TP-Link-9.08.47T-0028-846.bin`: `0xf5800af8`

## 2. Root Cause of the Blank Web UI in `0017` vs `0028`

Live socket captures from a unit running `0017` (`Server: ZOT-PS-47/9.8.0017`) revealed that every `.HTM`, `.js`, and `.css` response reported a `Content-Length` header approximately `4096` bytes larger than the actual body sent before closing the TCP socket (e.g., `status.js` sent `3051` bytes while declaring `Content-Length: 7147`; `top.js` sent `935` bytes while declaring `Content-Length: 5031`).

Disassembling the decompressed ARM ELF images (`e_entry = 0x8060`, load address `0x8000`) pinpointed the embedded web HTTP header builder:

- **`0017` (`0x1deb8`, branch at `0x1e244`)**: For MIME indices outside `1..3`, execution branches to `0x1e244`, where instruction `0x1e25c` executes `add r3, r3, #0x1000` (`+4096`) before formatting `Content-Length: %lu\n`.
- **`0028` (`0x1ec24`, branch at `0x1ef68`)**: TP-Link removed the `0x1e244` block. For `.htm` and `.js` responses (`index` outside `1..3`), `0x1ef70` branches directly to `0x1ef90`, omitting `Content-Length` and relying on `Connection: close`. For `.gif`, `.jpg`, and `.css`, it sends the exact file length without `+0x1000`.
- **`status.js` browser detection**: `0028` also added explicit `Chrome` and `Maxthon` user-agent checks in `adjuestlanguage()`.

## 3. Embedded WebFS Binary Structure (`0x7D258..0x0B7169`)

The ELF binary stores all web assets uncompressed inside `.rodata` starting at `0x7d258` (referenced via pointer `[0x1e21cc]`, initialized at `0x27424`). No external code or data pointers reference offsets inside `0x7d271..0x0b7169`, and `0x0b7169..0x0fcf9c` consists of `286,259` bytes of zero padding.

Directory entries use a simple singly-linked list relative to `fs_base = 0x7d258`:

- **Directory node**: `[u32 first_file_off][u32 next_dir_off][cstr dir_name]`
- **File node**: `[u32 data_off][u32 data_len][u32 next_file_off][cstr file_name]`

Replacing the two unused `TL-PS110U-EN.jpg` (`10,199` bytes) and `TL-PS110U-SC.jpg` (`9,382` bytes) banner images with `blank.gif` (`43` bytes) frees ~`19.5 KB`, allowing all modernized CSS, bilingual EN-US/PT-BR JS files, and the new `WINCFG.HTM` page to pack strictly below `0x0b7169` without shifting any ELF section or symbol.

## 4. MIME Table Patch & USB Printer Stack

- **CSS MIME fix**: Table `0xfe77c` maps `.css` (`[6]`) to `[7]` (`0xfe798`), which originally pointed to `0xfdc3c` (`"text/plain"`). `build_firmware.py` writes `"text/css\x00"` into unused zero padding at `0x0fcf90` and updates `0xfe798` to `0x0fcf90`.
- **USB Printer driver (`usblp`)**: Match table at `0x102eb0` binds `bInterfaceClass = 0x07`, `bInterfaceSubClass = 0x01`, protocols `1..3` (`0x102ebc`, `0x102ed0`). An embedded firmware loader at `0x102fcc` (`@PJL ENTER LANGUAGE=ACL` + `sihp1020` ELF) targets `0x03f0:0x2b17` (HP LaserJet 1020). There is no `usb-storage` (`0x08`) or `usb_modeswitch` driver in the firmware, so Smart Install devices like the HP LaserJet P1102w (`03f0:002a`) must have Smart Install disabled on the printer beforehand.
