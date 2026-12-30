#!/bin/sh
# Torre installer for Linux.
#
#   sh install.sh                    install the current release for this user
#   sh install.sh --file APP.tar.gz  install a local release archive
#   sh install.sh --uninstall        remove the app, keep library and settings
#
# Installs without root, in ~/.local by default. Change that with
# --prefix DIR or TORRE_PREFIX=/some/where.
set -eu

NAME="Torre"
SLUG="torre"
VERSION="${TORRE_VERSION:-0.3.0}"
BASE_URL="${TORRE_BASE_URL:-}"
PREFIX="${TORRE_PREFIX:-$HOME/.local}"
APP_DIR="$PREFIX/$SLUG.app"
BIN_DIR="$PREFIX/bin"
ARCHIVE=""
UNINSTALL=0
SHA256="${TORRE_SHA256:-}"

say() { printf '%s\n' "$*"; }
fail() { printf '%s: %s\n' "$0" "$*" >&2; exit 1; }

usage() {
	cat <<USAGE
Install $NAME for the current user on Linux.

Usage:
  sh install.sh [options]

Options:
  --version VERSION   release to install (default: $VERSION)
  --file ARCHIVE      install a local torre-*-linux-*.tar.gz
  --prefix DIR        install under DIR (default: $PREFIX)
  --sha256 HASH       verify the downloaded archive
  --uninstall         remove the app and its launcher; keep the library
  -h, --help          show this help

Environment:
  TORRE_VERSION, TORRE_BASE_URL, TORRE_PREFIX, TORRE_SHA256

The app is installed in \$PREFIX/torre.app, the command in \$PREFIX/bin/torre,
and a desktop entry in \$XDG_DATA_HOME/applications. Media, the SQLite library
and settings are kept outside the app directory, so upgrading is safe.
USAGE
}

while [ $# -gt 0 ]; do
	case "$1" in
		--version) [ $# -ge 2 ] || fail "--version needs a value"; VERSION="$2"; shift 2 ;;
		--file|--archive) [ $# -ge 2 ] || fail "$1 needs a value"; ARCHIVE="$2"; shift 2 ;;
		--prefix) [ $# -ge 2 ] || fail "--prefix needs a value"; PREFIX="$2"; shift 2 ;;
		--sha256) [ $# -ge 2 ] || fail "--sha256 needs a value"; SHA256="$2"; shift 2 ;;
		--uninstall) UNINSTALL=1; shift ;;
		-h|--help) usage; exit 0 ;;
		*) fail "unknown option: $1 (try --help)" ;;
	esac
done

APP_DIR="$PREFIX/$SLUG.app"
BIN_DIR="$PREFIX/bin"
if [ -n "${XDG_DATA_HOME:-}" ]; then
	DATA_HOME="$XDG_DATA_HOME"
elif [ "$PREFIX" = "$HOME/.local" ]; then
	DATA_HOME="$HOME/.local/share"
else
	DATA_HOME="$PREFIX/share"
fi
DESKTOP_FILE="$DATA_HOME/applications/$SLUG.desktop"
[ -n "$BASE_URL" ] || BASE_URL="https://github.com/sndgth/torre/releases/download/v$VERSION"

[ "$(uname -s)" = "Linux" ] || fail "$NAME runs on Linux"

if [ "$UNINSTALL" = 1 ]; then
	removed=0
	if [ -d "$APP_DIR" ]; then
		rm -rf "$APP_DIR"
		say "Removed $APP_DIR"
		removed=1
	fi
	if [ -L "$BIN_DIR/$SLUG" ]; then
		rm -f "$BIN_DIR/$SLUG"
		say "Removed $BIN_DIR/$SLUG"
		removed=1
	fi
	rm -f "$DESKTOP_FILE"
	if command -v update-desktop-database >/dev/null 2>&1; then
		update-desktop-database "$DATA_HOME/applications" >/dev/null 2>&1 || true
	fi
	[ "$removed" = 1 ] && say "Library, media and settings were left in place." || say "Nothing to remove."
	exit 0
fi

[ "$(id -u)" != 0 ] || fail "run as the user who will use $NAME, not as root"
[ -n "${HOME:-}" ] || fail "HOME is not set"

case "$(uname -m)" in
	x86_64|amd64) ARCH="amd64" ;;
	aarch64|arm64) ARCH="arm64" ;;
	*) fail "$NAME is not made for $(uname -m)" ;;
esac

WORK="$(mktemp -d)"
STAGING="$PREFIX/.$SLUG.app.install"
cleanup() { rm -rf "$WORK" "$STAGING"; }
trap cleanup EXIT
trap 'exit 1' HUP INT TERM

TARGET="linux-$ARCH"
if [ -z "$ARCHIVE" ]; then
	ARCHIVE="$WORK/$SLUG-$VERSION-$TARGET.tar.gz"
	URL="$BASE_URL/$SLUG-$VERSION-$TARGET.tar.gz"
	say "Downloading $URL"
	if command -v curl >/dev/null 2>&1; then
		curl -fL --retry 2 --proto '=https' -o "$ARCHIVE" "$URL" || fail "download failed; pass --file with a local archive"
	elif command -v wget >/dev/null 2>&1; then
		wget -O "$ARCHIVE" "$URL" || fail "download failed; pass --file with a local archive"
	else
		fail "install curl or wget, or pass --file with a local archive"
	fi
else
	[ -f "$ARCHIVE" ] || fail "no archive at $ARCHIVE"
fi

if [ -n "$SHA256" ]; then
	if command -v sha256sum >/dev/null 2>&1; then
		printf '%s  %s\n' "$SHA256" "$ARCHIVE" | sha256sum -c - >/dev/null || fail "checksum does not match"
	elif command -v shasum >/dev/null 2>&1; then
		ACTUAL="$(shasum -a 256 "$ARCHIVE" | awk '{print $1}')"
		[ "$ACTUAL" = "$SHA256" ] || fail "checksum does not match"
	else
		say "warning: no sha256 tool found; skipping checksum"
	fi
	say "Checksum OK"
fi

tar -tzf "$ARCHIVE" > "$WORK/names" 2>/dev/null || fail "$ARCHIVE is not a .tar.gz archive"
if grep -Eq '^/|(^|/)\.\.(/|$)' "$WORK/names"; then
	fail "$ARCHIVE contains paths outside the app"
fi
if ! grep -Eq '(^|/)torre$' "$WORK/names"; then
	fail "$ARCHIVE does not look like a $NAME release"
fi

say "Installing $NAME $VERSION in $APP_DIR"
mkdir -p "$PREFIX" "$BIN_DIR" "$DATA_HOME/applications"
rm -rf "$STAGING"
mkdir -p "$STAGING"
tar -xzf "$ARCHIVE" -C "$STAGING"

# Archives are usually flat (torre, libSqlitecore.so, icon.png). Accept a
# single top-level folder too, as tar users often make.
EXEC="$STAGING/$SLUG"
if [ ! -f "$EXEC" ] || [ ! -x "$EXEC" ]; then
	if [ -x "$STAGING/$SLUG/$SLUG" ]; then
		EXEC="$STAGING/$SLUG/$SLUG"
	else
		fail "the archive does not contain an executable named $SLUG"
	fi
fi

# Replace the app as a whole, never the data beside it.
rm -rf "$APP_DIR"
mv "$STAGING" "$APP_DIR"
REL_EXEC="${EXEC#$STAGING/}"
EXEC="$APP_DIR/$REL_EXEC"
ln -sf "$EXEC" "$BIN_DIR/$SLUG"

ICON="$APP_DIR/icon.png"
[ -f "$ICON" ] || ICON="$(dirname "$EXEC")/icon.png"

cat > "$DESKTOP_FILE" <<DESKTOP
[Desktop Entry]
Type=Application
Name=$NAME
Comment=Native torrent cinema
Exec=$EXEC
Icon=$ICON
Terminal=false
Categories=AudioVideo;Video;Player;
StartupWMClass=$SLUG
DESKTOP

if command -v update-desktop-database >/dev/null 2>&1; then
	update-desktop-database "$DATA_HOME/applications" >/dev/null 2>&1 || true
fi

if ! ldconfig -p 2>/dev/null | grep -q 'libgtk-4'; then
	say "warning: GTK 4 was not found. Install libgtk-4-1 4.14 or newer (or your distribution's equivalent)."
fi
if ! ldconfig -p 2>/dev/null | grep -q 'libgstreamer-1.0'; then
	say "warning: GStreamer was not found. Install the base, good and libav plugins for playback."
fi
if ! command -v ffmpeg >/dev/null 2>&1; then
	say "note: FFmpeg was not found; MKV/AVI remuxing and HEVC conversion will be unavailable."
fi

say ""
say "Installed $NAME $VERSION."
say "  app:      $APP_DIR"
say "  command:  $BIN_DIR/$SLUG"
say "  library:  ~/.config/Torre/torre.db (left in place on upgrades)"
case ":$PATH:" in
	*":$BIN_DIR:"*) ;;
	*) say "Add $BIN_DIR to your PATH, or run $EXEC directly." ;;
esac
say "Run: $SLUG"
