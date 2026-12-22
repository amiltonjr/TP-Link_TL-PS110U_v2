# TP-Link TL-PS110U v2 firmware (EN-US / PT-BR)

Modified firmware and build tools for the TP-Link TL-PS110U v2 USB print server (tested on hardware revision `Ver 2.6`, Star Semiconductor `STR8132` SoC), built on top of TP-Link's `9.08.47T-0028` release.

Because the TL-PS110U v2 is legacy hardware (`2010` to `2013` era, `1 MB` NOR Flash, `2 MB` SDRAM, ThreadX RTOS), its stock web interface and default protocols run into compatibility issues on current browsers and Windows 10/11 systems. This firmware adapts the embedded web layer to current standards so the hardware stays usable without an external proxy.

## Why this project exists

Stock units hit three problems on current networks:

1. Blank pages on `100706` (`0017`) firmware. The `2010` `0017` image from TP-Link's support site adds `4096` bytes (`+0x1000`) to the HTTP `Content-Length` header on `.htm`, `.js`, and `.css` files. Current builds of Chrome, Edge, and Firefox treat that mismatch as a truncated download (`ERR_CONTENT_LENGTH_MISMATCH`) and leave `SYSTEM.HTM` blank.
2. Broken CSS styling and legacy layout in `0028`. TP-Link fixed the `Content-Length` bug in the `2013/04/19` `0028` release, yet `.css` assets still come back as `text/plain`, a disabled Rendezvous SSI block in `TCPIP.HTM` prints `[SSI error]`, and the pages rely on an old light gray table design.
3. Windows 10 and 11 defaults plus HP Smart Install. Microsoft disables `SMB1Protocol-Client` and insecure guest logons on recent Windows builds, and printers like the HP LaserJet Pro P1102w expose a virtual CD-ROM via HP Smart Install until switched to standard USB Printer Class mode.

## Screenshots (EN-US)

Status page (`SYSTEM.HTM`) showing the dark theme, tab borders, and top-right `EN-US | PT-BR` switcher (English is the default whenever no language cookie is set):

![Status page in English](docs/images/ui-status.png)

TCP/IP setup page (`CTCPIP.HTM`):

![TCP/IP setup page in English](docs/images/ui-tcpip-setup.png)

Built-in Windows Setup tab (`WINCFG.HTM`) displaying live IP data, setup script downloads, and HP LaserJet P1102w instructions:

![Windows Setup tab in English](docs/images/ui-windows-setup.png)

## What this firmware changes

The ThreadX kernel, USB stack, TCP/IP stack, Raw 9100 service, and LPR service from `0028` remain unchanged. All edits live inside the CSS MIME mapping and the embedded WebFS (`0x7d258..0x0b7169`):

- Preserves the `0028` HTTP `Content-Length` fix so Chrome, Edge, and Firefox open the admin interface directly without a local proxy.
- Serves `.css` files as `text/css` instead of `text/plain` (`0xfe798` updated to `0x0fcf90`) and removes the dead Rendezvous SSI comment from `TCPIP.HTM`.
- Replaces the legacy light gray stylesheets with a high contrast dark slate palette (`#0b1120` background, `#111827` cards) and clear borders around navigation tabs and form inputs.
- Adds a persistent `EN-US | PT-BR` toggle in the top right header via the `psLang` cookie, defaulting to English (US) on first load.
- Adds the `Windows Setup` (`WINCFG.HTM`) tab, which reads the unit's current IP, subnet, gateway, hostname, and SMB share from SSI tags and generates client download scripts with the current IP already filled in:
  - Windows 11 (`.ps1`): enables `SMB1Protocol-Client`, configures `mrxsmb10` and `EnableInsecureGuestLogons`, opens Private profile File and Printer Sharing firewall rules, and creates a Standard TCP/IP Port (`RAW 9100` or `LPR lp1`).
  - Windows 10 (`.ps1`): applies the same client and port configuration for Windows 10.
  - Windows 7 (`.bat`): starts `LanmanWorkstation` and `Spooler`, enables firewall rules, and creates the TCP/IP port through `prnport.vbs`.
- Fits strictly within the original WebFS footprint (`0x0b411e` vs `0x0b7169`) with zero code or pointer shifts elsewhere in the binary. The final `.bin` is `338,078` bytes (`26,500` bytes smaller than the stock `0028` image at `364,578` bytes).

## Hardware and Windows 11 requirements

Read these constraints before flashing because the TL-PS110U v2 runs a proprietary `STR8132` image inside `1 MB` of Flash and `2 MB` of RAM:

- HP LaserJet P1102w (`03f0:002a`): Unlike the HP LaserJet 1020 (which has a firmware loader built into the print server), the P1102w ships with HP Smart Install enabled, presenting a USB Mass Storage virtual CD-ROM (`bInterfaceClass 0x08`) instead of a USB printer (`bInterfaceClass 0x07`). The TL-PS110U only includes a `usblp` (`0x07`) printer driver and has no `usb-storage` or mode-switching stack. Connect the P1102w directly to a Windows PC over USB once and disable Smart Install using HP's official `SIUtility.exe` or `SIUtility64.exe` tool. If you connect the printer through Ethernet on the TL-PS110U, turn off the printer's Wi-Fi and uncheck "Enable bidirectional support" in the Windows printer port properties.
- Supported network print protocols: The hardware supports Raw TCP (port `9100`), LPR (port `515`, queue `lp1`), legacy HTTP IPP 1.0, and SMBv1. It does not support IPP Everywhere, Mopria, SMBv2/v3, or mDNS. Windows automatic discovery will not detect it on Windows 10 or 11, so install the printer manually using a Standard TCP/IP Port (`RAW 9100` works best, or `LPR lp1` with LPR Byte Counting enabled).

## Repository structure

```text
.
├── docs/
│   ├── TECHNICAL_ANALYSIS.md                     # Binary format and compatibility notes
│   └── images/                                   # EN-US web interface screenshots
├── firmware/
│   ├── original/
│   │   └── MPS47-TP-Link-9.08.47T-0028-846.bin   # Stock TP-Link v2 0028 base firmware
│   └── release/
│       └── MPS47-TP-Link-9.08.47T-0028-EN-PTBR-Mod.bin
├── scripts/
│   ├── build_firmware.py                         # Firmware packager
│   ├── verify_firmware.py                        # Integrity, WebFS, browser, and PowerShell verifier
│   ├── http_fix_proxy.py                         # Local HTTP proxy for upgrading units stuck on 0017
│   └── Configure-Win11-PrintServer.ps1           # Standalone Windows 11 setup script
└── src/web/                                      # Custom CSS, bilingual JS files, and WINCFG.HTM
```

## Flashing the firmware

If your print server already runs `0028` (or a previous build of this mod):

1. Open `http://<print-server-ip>/UPGRADE.HTM` in any browser (factory IP is `192.168.0.10`, default login is `admin` / `admin`).
2. Select `firmware/release/MPS47-TP-Link-9.08.47T-0028-EN-PTBR-Mod.bin` and click "Firmware Upgrade".
3. Wait for the device to reboot without unplugging power or Ethernet.

If your print server is still on `0017` (`100706`) and shows a blank page:

Browsers cannot load the `0017` web UI directly because of the `+4096` `Content-Length` header bug. Start the included HTTP proxy on a computer in the `192.168.0.x` subnet:

```powershell
python scripts\http_fix_proxy.py
```

Open `http://127.0.0.1:18010/UPGRADE.HTM`, upload `firmware/release/MPS47-TP-Link-9.08.47T-0028-EN-PTBR-Mod.bin`, and let the unit restart. Once the update finishes, stop the proxy and connect to `http://192.168.0.10/` directly.

## Building and verifying from source

Building requires Python 3.10+ and 7-Zip (`7z.exe`, used with `-tgzip -mx=9` to match TP-Link's `TEMP.bin` container). Running the verification suite also requires Chrome or Edge, Node.js, and PowerShell.

```powershell
python scripts\build_firmware.py
python scripts\verify_firmware.py
```

## Disclaimer

This firmware is provided as-is to keep legacy hardware working with current systems. Updating firmware always carries risk; never cut power or network connectivity during a flash.
