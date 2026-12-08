#!/usr/bin/env bash
# Local-network preview of the Pecuvate Main Site: a production build served
# from this workstation to anyone on the same Wi-Fi/LAN. Netlify deploy
# previews are not used (build minutes are shared across every site); review
# a branch here before merging.
#
#   bash ops/lan-preview.sh            # build, then serve on port 3106
#   PORT=3107 bash ops/lan-preview.sh  # another port. 3100-3109 is the LAN preview range; taken: 3100 Members,
#                                      # 3101 Empowr Dashboard, 3102 BFG Hub, 3103 Pecuvate Dashboard,
#                                      # 3104 Analytics Hub, 3105 Zenium dev. This site: 3106.
#
# The build copies Netlify's: a clean, lockfile-exact install and the Node
# major version from netlify.toml. If it builds here it should build on
# Netlify. The site is fully static and needs no secrets.

set -euo pipefail

PORT="${PORT:-3106}"
REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
LAN_IP="$(hostname -I | awk '{print $1}')"

NODE_MAJOR="$(sed -n 's/^ *NODE_VERSION *= *"\([0-9]*\).*/\1/p' "$REPO/netlify.toml")"
: "${NODE_MAJOR:?lan-preview: no NODE_VERSION in netlify.toml}"

# The build bakes PORT into every link, so the server must get exactly this
# port. If it is busy astro moves to the next free one (seen on 3105) and the
# links break: stop an old preview of this site, refuse anything else.
port_pid() { ss -ltnpH "sport = :$PORT" 2>/dev/null | sed -n 's/.*pid=\([0-9]*\).*/\1/p' | head -1; }
PID="$(port_pid)"
if [ -n "$PID" ]; then
  if tr '\0' ' ' < "/proc/$PID/cmdline" 2>/dev/null | grep -q astro \
     && [ "$(readlink "/proc/$PID/cwd" 2>/dev/null)" = "$REPO/src" ]; then
    echo "lan-preview: stopping the old preview on port ${PORT} (pid ${PID})"
    kill "$PID"
    for _ in $(seq 1 20); do [ -z "$(port_pid)" ] && break; sleep 0.25; done
  fi
  if [ -n "$(port_pid)" ]; then
    echo "lan-preview: port ${PORT} is in use by another program (pid $(port_pid)). Pick another: PORT=3107 bash ops/lan-preview.sh" >&2
    exit 1
  fi
fi

cd "$REPO/src"
echo "lan-preview: installing (frozen lockfile, as Netlify does)..."
pnpm install --frozen-lockfile
export PUBLIC_SITE_URL="http://${LAN_IP}:${PORT}" PUBLIC_BLOG_URL="http://${LAN_IP}:${PORT}/blog"
echo "lan-preview: links point at the preview (${PUBLIC_SITE_URL})"
echo "lan-preview: building on Node ${NODE_MAJOR} (Netlify's version)..."
npx -y "node@${NODE_MAJOR}" node_modules/astro/bin/astro.mjs build
echo
echo "lan-preview: serving at http://${LAN_IP}:${PORT}  - share this with anyone on the network."
echo "             Ctrl+C to stop. Branch: $(git rev-parse --abbrev-ref HEAD) @ $(git rev-parse --short HEAD)"
exec pnpm exec astro preview --host 0.0.0.0 --port "$PORT"
