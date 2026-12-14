#!/bin/sh
# ci_setup.sh -- prepare the KiCad container (kicad/kicad:10.0.x[-full], Debian, run as root) for the tools: the CI
# workflows (.github/workflows/build.yml, release.yml) run it from the project root; a local Docker run the same.
#   1. python3-venv / pip / zip from Debian (the image has Python and pcbnew, but no pip)
#   2. a venv WITH the system packages (pcbnew stays importable) holding requirements.txt -> $VENV (default /opt/venv);
#      on GitHub Actions its bin/ goes onto the PATH of the later steps
#   3. KiCad's default global library tables for this user (KiCad's first run copies them; without them the
#      schematic ERC reports every stock symbol as lib_symbol_issues)
set -eu
VENV="${VENV:-/opt/venv}"
export DEBIAN_FRONTEND=noninteractive
apt-get update -qq >/dev/null
apt-get install -y -qq --no-install-recommends python3-venv python3-pip zip >/dev/null
python3 -m venv --system-site-packages "$VENV"
"$VENV/bin/pip" install --disable-pip-version-check -q -r requirements.txt
cfg="${KICAD_CONFIG_HOME:-${XDG_CONFIG_HOME:-$HOME/.config}/kicad}/10.0"
mkdir -p "$cfg"
for t in sym-lib-table fp-lib-table; do
  [ -f "$cfg/$t" ] || cp "/usr/share/kicad/template/$t" "$cfg/$t"
done
if [ -n "${GITHUB_PATH:-}" ]; then echo "$VENV/bin" >> "$GITHUB_PATH"; fi
# 4. git: on GitHub the checkout belongs to the runner's user while the container runs as root, and actions/checkout's
#    own safe.directory entry is temporary -> later git calls (publish_export.py's git ls-files) refuse the "dubious
#    ownership"; mark the project root safe for this container
git config --global --add safe.directory "$PWD"
echo "ci_setup: $("$VENV/bin/python" --version), kicad-cli $(kicad-cli version), pcbnew $(python3 -c 'import pcbnew; print(pcbnew.Version())'), library tables in $cfg"
