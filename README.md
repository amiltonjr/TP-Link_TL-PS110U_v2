# TP-Link TL-PS110U v2 Modernized Firmware (EN-US / PT-BR)

Modified firmware and reproducible build toolchain for the **TP-Link TL-PS110U v2** (tested on hardware revision `Ver 2.6`, Star Semiconductor `STR8132` SoC), based on TP-Link's official `9.08.47T-0028` release.

## Why this project exists

The TL-PS110U v2 is legacy networking hardware (`2010`–`2013` era, `1 MB` NOR Flash, `2 MB` SDRAM, ThreadX RTOS). When connected to modern Windows 10/11 systems and modern browsers (Chrome, Edge, Firefox), stock setups run into several compatibility barriers:

1. **Broken Web UI on stock `100706` (`0017`) firmware**: The `2010` `0017` firmware shipped on TP-Link's support portal adds a hardcoded `4096` bytes (`+0x1000`) to the HTTP `Content-Length` header for `.htm`, `.js`, and `.css` responses. Modern browsers strictly enforce `Content-Length` and abort or hang (`ERR_CONTENT_LENGTH_MISMATCH`), leaving `SYSTEM.HTM` completely blank.
2. **Legacy UI & wrong CSS MIME type**: Even on the newer official `0028` (`2013/04/19`) build, `.css` files are served as `text/plain`, a commented-out Rendezvous SSI tag in `TCPIP.HTM` outputs `[SSI error]`, and the web UI uses a dated 2005 light-gray table-slice layout.
3. **Modern Windows 10/11 defaults**: Microsoft disables the `SMB1Protocol-Client` feature and insecure guest logons by default on Windows 10/11, and host-based USB printers (such as the **HP LaserJet Pro P1102w**) ship with **HP Smart Install** enabled, which prevents hardware print servers from detecting them until switched to standard USB Printer Class mode.

This modified firmware keeps TP-Link's `0028` core RTOS, USB stack, TCP/IP, Raw 9100, and LPR engines completely untouched while modernizing the embedded web interface, adding bilingual **English (US)** (default) and **Portuguese (BR)** support with a top-right switcher, fixing `.css` MIME handling, and embedding a built-in **Windows Setup** page that generates ready-to-run configuration scripts pre-filled with the device's live IP address.

## Features

- **Based on official `9.08.47T-0028`**: Preserves the `0028` fix that removes the `+4096` `Content-Length` bug from `0017`, restoring direct access in Chrome, Edge, and Firefox without needing an external proxy.
- **Dark-mode responsive UI**: High-contrast dark slate interface (`#0b1120` / `#111827`) with clearly outlined tabs, dark form controls, and clean card sections.
- **Bilingual (EN-US default / PT-BR)**: Top-right `EN-US | PT-BR` toggle stored in a persistent `psLang` cookie. Defaults to English (US) on first visit or when cookies are cleared.
- **Built-in `Windows Setup` (`WINCFG.HTM`) tab**: Displays the live print server IP, subnet, gateway, hostname, and SMB share via SSI tags, and lets administrators download dynamically generated setup scripts pre-configured with the device's current IP:
  - **Windows 11 (`.ps1`)**: Enables `SMB1Protocol-Client` (client only), configures `mrxsmb10`, enables `EnableInsecureGuestLogons`, opens Private profile File & Printer Sharing firewall rules, and creates the `Standard TCP/IP Port` (`RAW 9100` or `LPR lp1`).
  - **Windows 10 (`.ps1`)**: Same automated setup adapted for Windows 10.
  - **Windows 7 (`.bat`)**: Starts `LanmanWorkstation`/`Spooler`, enables firewall rules, and creates the TCP/IP port via `prnport.vbs`.
- **Web server fixes**: Updates the MIME table entry for `.css` from `text/plain` to `text/css` (`0xfe798` -> `0x0fcf90`) and removes the dead Rendezvous SSI comment from `TCPIP.HTM`.
- **Brick-safe binary layout**: Zero code or pointer shifts anywhere outside the embedded WebFS (`0x7d258..0x0b7169`). Compressed output size (`338,078` bytes) is `26,500` bytes smaller than the stock `0028` image (`364,578` bytes).

## Hardware & Windows 11 limitations (read before flashing)

Because the TL-PS110U v2 runs a closed-source `STR8132` binary inside `1 MB` Flash and `2 MB` RAM:

- **HP LaserJet P1102w (`03f0:002a`)**: Unlike the HP LaserJet 1020 (whose firmware loader is embedded in the print server), the P1102w ships with **HP Smart Install**, exposing a USB Mass Storage virtual CD-ROM (`bInterfaceClass 0x08`) instead of a printer (`bInterfaceClass 0x07`). This print server only has a `usblp` (`0x07`) driver and no `usb-storage` / `usb_modeswitch` stack. You must connect the P1102w directly to a Windows PC via USB **once** and disable Smart Install using HP's official `SIUtility.exe` / `SIUtility64.exe` utility. Also turn off the printer's built-in Wi-Fi if using Ethernet via the TL-PS110U, and uncheck **Enable bidirectional support** in Windows port properties.
- **No IPP Everywhere / Mopria / SMBv2-v3 / mDNS**: The device supports Raw TCP (port `9100`), LPR (port `515`, queue `lp1`), legacy HTTP IPP 1.0, and SMBv1. On Windows 10/11, install printers manually via **Standard TCP/IP Port** (`RAW 9100` recommended, or `LPR lp1` with LPR Byte Counting enabled) rather than automatic network discovery.

## Repository layout

```text
.
├── firmware/
│   ├── original/
│   │   └── MPS47-TP-Link-9.08.47T-0028-846.bin   # Stock TP-Link V2 0028 base firmware
│   └── release/
│       └── MPS47-TP-Link-9.08.47T-0028-EN-PTBR-Mod.bin
├── src/web/                                      # Custom CSS, bilingual JS packs, and WINCFG.HTM
├── scripts/
│   ├── build_firmware.py                         # Reproducible firmware builder
│   ├── verify_firmware.py                        # Integrity, WebFS, Chrome/Edge, and PS AST verifier
│   ├── http_fix_proxy.py                         # Local proxy to rescue units stuck on buggy 0017
│   └── Configure-Win11-PrintServer.ps1           # Standalone Windows 11 workshop setup script
└── docs/
    └── TECHNICAL_ANALYSIS.md                     # Reverse engineering & binary format notes
```

## Flashing instructions

### If your unit is currently on `0028` (or this mod)

1. Open `http://<print-server-ip>/UPGRADE.HTM` in your browser (factory default IP: `192.168.0.10`, default credentials: `admin` / `admin`).
2. Select `firmware/release/MPS47-TP-Link-9.08.47T-0028-EN-PTBR-Mod.bin` and click **Firmware Upgrade**.
3. Wait for the reboot without disconnecting power or Ethernet.

### If your unit is on `0017` (`100706`) and shows a blank page

Modern browsers cannot render the web UI of `0017` directly because of the `+4096` `Content-Length` bug. Run the included HTTP-fixing proxy on a PC in the same subnet (`192.168.0.x`):

```powershell
python scripts\http_fix_proxy.py
```

Then open `http://127.0.0.1:18010/UPGRADE.HTM`, upload `firmware/release/MPS47-TP-Link-9.08.47T-0028-EN-PTBR-Mod.bin`, and wait for the unit to reboot. Afterward, stop the proxy and access `http://192.168.0.10/` directly.

## Building & verifying from source

Requirements: Python 3.10+, 7-Zip (`7z.exe`, used for `-tgzip -mx=9` compression matching TP-Link's `TEMP.bin` container), and Chrome/Edge + Node.js + PowerShell for running the full verification suite.

```powershell
python scripts\build_firmware.py
python scripts\verify_firmware.py
```

## Disclaimer

This firmware modification is provided as-is for reviving legacy hardware. Flashing modified firmware always carries risk; never interrupt power or Ethernet during an update.
