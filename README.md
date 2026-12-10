<p align="center"><img src="assets/crowflight.png" width="96" alt="Crowflight logo"></p>
<h1 align="center">Crowflight</h1>
<p align="center"><a href="https://github.com/Badnite-Tech-Games/crowflight/releases/latest"><img src="https://img.shields.io/github/v/release/Badnite-Tech-Games/crowflight?label=release" alt=""></a> <a href="https://github.com/Badnite-Tech-Games/crowflight/releases"><img src="https://img.shields.io/github/downloads/Badnite-Tech-Games/crowflight/total?label=downloads" alt=""></a> <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt=""></a> <a href="https://github.com/Badnite-Tech-Games/crowflight/releases/latest"><img src="https://img.shields.io/badge/platform-Windows%20%7C%20Linux-555" alt=""></a> <a href="https://dotnet.microsoft.com"><img src="https://img.shields.io/badge/.NET-11-512BD4" alt=""></a></p>
<p align="center">A desktop app for <a href="https://github.com/esnet/iperf">iperf3</a>: measure how fast your network really is.<br>Free and open source, for Windows and Linux, by <a href="https://badnite.tech/software/#crowflight">badnite.tech</a>.</p>
<p align="center"><a href="https://github.com/Badnite-Tech-Games/crowflight/releases/latest"><b>Download</b></a> · <a href="https://badnite.tech/software/#crowflight">Website</a> · <a href="README.tr.md">Türkçe</a></p>

![Crowflight](docs/screenshots/en/test.png)

## Features

**Test**
- TCP and UDP: upload, download or both at once, up to 128 streams
- One-press test profiles and your own saved profiles
- Bitrate limit, warm-up, window size, DSCP marking, repeat on a timer
- Server mode on up to 8 ports; works with a plain `iperf3 -s`

**Measure**
- Throughput per second, average, peak, minimum and stability
- Ping, jitter and latency under load (bufferbloat)
- Packet loss, retransmits and your network card’s link speed

**Browser test**
- Phones, tablets and TVs test by scanning a QR code, nothing to install
- Download, upload, ping, jitter and latency under load
- Name the room and compare: bars per place and the change since last time
- Watch the phone’s test live on the computer
- A grade, what the link is good for, and the result saved as a picture
- Server-only mode: `crowflight --web`

**Tools**
- Full test in one press
- Maximum UDP rate and path MTU
- Ping, port check, DNS lookup and traceroute
- This computer’s network settings

**Results**
- A plain-language verdict, pass or fail against your expected speed
- History, trend chart and side-by-side comparison
- PDF, PNG, HTML and CSV export, in bits or bytes

**Make it yours**
- Your title, logo and colour on the test page and reports
- 7 themes, English and Turkish
- Built-in guide

## Screenshots

| | |
|---|---|
| ![](docs/screenshots/en/devices.png) | ![](docs/screenshots/en/tools.png) |
| ![](docs/screenshots/en/rooms.png) | <img src="docs/screenshots/en/phone.png" width="260" alt=""> |
| ![](docs/screenshots/en/history.png) | ![](docs/screenshots/en/guide.png) |

## Install

| System | [File](https://github.com/Badnite-Tech-Games/crowflight/releases/latest) |
|---|---|
| Windows 10 / 11 | `…-windows-x64-setup.exe` |
| Windows, portable | `…-windows-x64-portable.zip` |
| Debian / Ubuntu | `crowflight_…_amd64.deb` |
| Linux, portable | `…-linux-x64-portable.tar.gz` |

Linux needs iperf3 3.17 or newer. The Windows files are not code signed: choose **More info**, then **Run anyway**.

The browser test page is plain HTTP and open to anyone on your network who has the link. Only test networks you are allowed to test.

## How it works
```
Window (system web view)  ──►  local server on 127.0.0.1  ──►  iperf3  ──►  the other computer
Phone / TV browser        ──►  browser test on your LAN (only while it is on)
```

## Automatic updates
An installed Windows copy checks the latest release when it starts, downloads the installer in the background, verifies its ECDSA P-256 signature and installs it when you close the app. Unsigned or altered files are never run. Portable and Linux packages are updated by hand.

## Built with
| Part | Language and tools |
|---|---|
| App core | C#, .NET 11, ASP.NET Core minimal API |
| Window | Photino.NET (WebView2 on Windows, WebKitGTK on Linux) |
| Interface | JavaScript, HTML, CSS, with no framework |
| Measurements | iperf3 |
| QR code | QRCoder |
| Packages | NSIS, Bash, PowerShell |

## Project layout
| Folder | Contents |
|---|---|
| `src/` | Test runner, iperf3 handling, browser test server, updater, self-test |
| `ui/` | Interface and the phone page |
| `packaging/` | Installer, .deb, signing, third-party licences |

## Build
Needs the .NET 11 SDK.
```bash
dotnet run                  # start the app
dotnet run -- --self-test   # tests
bash packaging/build.sh     # all packages
```

## Privacy
Crowflight sends no data about you or your tests. An installed Windows copy asks GitHub for a newer version when it starts; switch that off in Settings. Tests run only against the computers you choose.

## Code signing policy
The Windows files are not code-signed yet. We intend to apply to the SignPath Foundation programme for free code signing of open-source projects.
Committers, reviewers and release approvers: owners of the [Badnite-Tech-Games](https://github.com/Badnite-Tech-Games) organisation.

## License

[MIT](LICENSE). Bundled components: [THIRD-PARTY.md](packaging/THIRD-PARTY.md).
