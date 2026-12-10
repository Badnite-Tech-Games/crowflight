#!/usr/bin/env bash
# Runs in Linux from build/linux: packs ./Crowflight into a .deb and a portable .tar.gz.
set -euo pipefail
VERSION=$1
root=$(mktemp -d)   # a Linux file system, so permissions survive
trap 'rm -rf "$root"' EXIT
mkdir -p "$root/DEBIAN" "$root/opt/crowflight" "$root/usr/bin" "$root/usr/share/applications" "$root/usr/share/icons/hicolor/512x512/apps"
cp -r Crowflight/. "$root/opt/crowflight/"
rm "$root/opt/crowflight/deb.sh"
mv "$root/opt/crowflight/crowflight.desktop" "$root/usr/share/applications/"
cp "$root/opt/crowflight/crowflight.png" "$root/usr/share/icons/hicolor/512x512/apps/"
find "$root" -type d -exec chmod 755 {} +
find "$root" -type f -exec chmod 644 {} +
chmod 755 "$root/opt/crowflight/crowflight"
ln -s /opt/crowflight/crowflight "$root/usr/bin/crowflight"
cat > "$root/DEBIAN/control" <<EOF
Package: crowflight
Version: $VERSION
Architecture: amd64
Maintainer: badnite.tech <noreply@badnite.tech>
Depends: libstdc++6, libgcc-s1, zlib1g, libssl3t64 | libssl3, libc6, libwebkit2gtk-4.1-0, libnotify4, libicu74 | libicu76 | libicu78 | libicu72
Recommends: iperf3 (>= 3.17)
Section: net
Priority: optional
Homepage: https://badnite.tech
Description: Network throughput tests with iperf3
 A desktop interface for iperf3 with a live chart, history, comparison and reports.
EOF
dpkg-deb --root-owner-group --build "$root" "crowflight_${VERSION}_amd64.deb" >/dev/null

# portable archive, also built on the Linux file system for correct permissions
out=$PWD
stage=$(mktemp -d)
trap 'rm -rf "$root" "$stage"' EXIT
mkdir -p "$stage/Crowflight"
cp -r Crowflight/. "$stage/Crowflight/"
rm "$stage/Crowflight/deb.sh" "$stage/Crowflight/crowflight.desktop"
touch "$stage/Crowflight/portable"
find "$stage" -type d -exec chmod 755 {} +
find "$stage" -type f -exec chmod 644 {} +
chmod 755 "$stage/Crowflight/crowflight"
tar -C "$stage" --owner=0 --group=0 -czf "$out/Crowflight-$VERSION-linux-x64-portable.tar.gz" Crowflight
