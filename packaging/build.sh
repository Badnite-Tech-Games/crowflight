#!/usr/bin/env bash
# Builds every package into release/. Run from Git Bash on Windows:
#   bash packaging/build.sh
# Needs: .NET 11 SDK, NSIS, WSL (for the .deb), curl, unzip.
set -euo pipefail
cd "$(dirname "$0")/.."
VERSION=$(sed -n 's:.*<Version>\(.*\)</Version>.*:\1:p' Crowflight.csproj)
IPERF=3.22.1
IPERF_SHA=e6e4121d5bff91d13a07dc84c7cadf222cca93a5adcec3df21a03ca384604962
NSIS="${NSIS:-/c/Program Files (x86)/NSIS/makensis.exe}"

rm -rf release build
mkdir -p release build tools/dl

zip_file=tools/dl/iperf-$IPERF-win64.zip
[ -f "$zip_file" ] || curl -fsSL -o "$zip_file" "https://github.com/ar51an/iperf3-win-builds/releases/download/$IPERF/iperf-$IPERF-win64.zip"
echo "$IPERF_SHA *$zip_file" | sha256sum -c -

publish() {
  dotnet publish Crowflight.csproj -c Release -r "$1" --self-contained -p:PublishSingleFile=true \
    -p:IncludeNativeLibrariesForSelfExtract=true -o "$2" --nologo -v q
  cp LICENSE packaging/THIRD-PARTY.md README.md README.tr.md "$2"/
  cp -r packaging/licenses "$2"/
}

# Windows: iperf3 is included
win=build/win/Crowflight
publish win-x64 "$win"
unzip -oq "$zip_file" -d "$win"
cp assets/crowflight.ico "$win"/
(cd build/win && MSYS_NO_PATHCONV=1 "$NSIS" -V2 -DVERSION="$VERSION" "$(cygpath -w ../../packaging/installer.nsi)")
touch "$win/portable"
(cd build/win && powershell.exe -NoProfile -Command "Compress-Archive -Path Crowflight -DestinationPath ../../release/Crowflight-$VERSION-windows-x64-portable.zip")

# Linux: uses the system's iperf3
linux=build/linux/Crowflight
publish linux-x64 "$linux"
cp assets/crowflight.png packaging/crowflight.desktop packaging/deb.sh "$linux"/
(cd build/linux && MSYS_NO_PATHCONV=1 wsl.exe bash Crowflight/deb.sh "$VERSION")
mv build/linux/*.deb build/linux/*.tar.gz release/

# the in-app updater only installs signed files; the key is on the maker's computer
[ -f "$HOME/.badnite/update-key.pem" ] || echo "WARNING: no signing key, installed copies will not update to this build"
[ -f "$HOME/.badnite/update-key.pem" ] && pwsh -NoProfile -NonInteractive -File packaging/sign.ps1 -File "$(cygpath -w release/*setup.exe)"

(cd release && sha256sum *.exe *.zip *.deb *.tar.gz > SHA256SUMS.txt)
ls -l release
