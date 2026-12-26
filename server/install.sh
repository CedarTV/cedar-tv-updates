#!/usr/bin/env bash
# Cedar Server Linux installer. Safe to run again: config and recordings persist.
set -Eeuo pipefail

INSTALL_DIR=${CEDAR_INSTALL_DIR:-/opt/cedar-server}
DATA_DIR=${CEDAR_DATA_DIR:-/var/lib/cedar-server}
MODE=${CEDAR_MODE:-private}
IMAGE=${CEDAR_IMAGE:-ghcr.io/cedartv/cedar-server:1}
TIMEZONE=${CEDAR_TIMEZONE:-}
DOMAIN=${CEDAR_DOMAIN:-}
LAN_IP=
REMOTE_URL=
umask 077
PUID=${CEDAR_PUID:-1000}
PGID=${CEDAR_PGID:-1000}
LOCAL_IMAGE=0
NON_INTERACTIVE=0
ASSUME_YES=0

usage() {
  cat <<'EOF'
Cedar Server Linux installer

Usage:
  install.sh [--mode private|tailscale|caddy|lan] [options]
  install.sh update|status|backup|restore <archive>

Options:
  --mode MODE          private (default), lan, tailscale, or caddy
  --lan-ip IP          Private IPv4 address of this home server (lan mode only)
  --domain NAME        DNS name required by caddy (for example dvr.example.net)
  --timezone ZONE      IANA timezone (default: detected host timezone)
  --install-dir PATH   Deployment files (default: /opt/cedar-server)
  --data-dir PATH      Persistent config and recordings (default: /var/lib/cedar-server)
  --image IMAGE        Cedar Server image (default: ghcr.io/cedartv/cedar-server:1)
  --local-image        Use an image already built on this Docker host
  --yes                Do not ask for confirmation
  --non-interactive    Fail instead of asking a question

Only explicit lan mode publishes 8984 on a private network interface. Tailscale and Caddy proxy to
the localhost-only Cedar port.
EOF
}

die() { printf 'cedar-install: %s\n' "$*" >&2; exit 1; }
log() { printf 'cedar-install: %s\n' "$*"; }
confirm() {
  local prompt=$1 answer
  [[ $ASSUME_YES == 1 ]] && return 0
  [[ $NON_INTERACTIVE == 1 ]] && die "confirmation required; add --yes"
  read -r -p "$prompt [y/N] " answer
  [[ $answer == y || $answer == Y ]] || die "cancelled"
}
command_exists() { command -v "$1" >/dev/null 2>&1; }

detect_timezone() {
  local detected=
  if command_exists timedatectl; then detected=$(timedatectl show --property=Timezone --value 2>/dev/null || true); fi
  [[ -n $detected && $detected != n/a ]] || [[ ! -r /etc/timezone ]] || detected=$(sed -n '1p' /etc/timezone)
  [[ -n $detected ]] || detected=$(date +%Z 2>/dev/null || true)
  [[ -n $detected && $detected != UTC && $detected != GMT ]] || detected=UTC
  printf '%s' "$detected"
}

setup_docker() {
  command_exists docker && return 0
  [[ -r /etc/os-release ]] || die "Docker is required; automatic setup supports Ubuntu and Debian only"
  . /etc/os-release
  [[ ${ID:-} == ubuntu || ${ID:-} == debian ]] || die "Docker is required; automatic setup supports Ubuntu and Debian only"
  command_exists apt-get || die "Docker is required; apt-get was not found"
  [[ $(id -u) == 0 ]] || die "automatic Docker setup requires root"
  confirm "Docker is missing. Configure the official Docker apt repository and install Docker Engine"
  apt-get update
  apt-get install -y ca-certificates curl gnupg
  install -d -m 0755 /etc/apt/keyrings
  curl -fsSL "https://download.docker.com/linux/${ID}/gpg" -o /etc/apt/keyrings/docker.asc
  chmod a+r /etc/apt/keyrings/docker.asc
  local codename=${VERSION_CODENAME:-}
  [[ -n $codename ]] || codename=$(lsb_release -cs 2>/dev/null) || die "could not determine distribution codename"
  printf 'deb [arch=%s signed-by=/etc/apt/keyrings/docker.asc] https://download.docker.com/linux/%s %s stable\n' "$(dpkg --print-architecture)" "$ID" "$codename" >/etc/apt/sources.list.d/docker.list
  chmod 644 /etc/apt/sources.list.d/docker.list
  apt-get update
  apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
  systemctl enable --now docker 2>/dev/null || true
  command_exists docker || die "Docker installation did not provide docker"
}

tailscale_dns_name() {
  local json dns
  json=$(tailscale status --json 2>/dev/null || true)
  if command_exists jq; then dns=$(printf '%s' "$json" | jq -r '.Self.DNSName // empty' 2>/dev/null || true)
  else dns=$(printf '%s' "$json" | sed -n 's/.*"DNSName"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/p' | head -n1); fi
  dns=${dns%.}
  [[ $dns =~ ^[A-Za-z0-9.-]+$ && $dns == *.* ]] || die "could not determine Tailscale tailnet DNS name"
  printf '%s' "$dns"
}

wait_ready() {
  local tries=30
  command_exists curl || die "curl is required for the Cedar readiness check"
  while (( tries > 0 )); do
    if curl --fail --silent --show-error --max-time 2 http://127.0.0.1:8984/v1/health >/dev/null 2>&1; then
      docker exec cedar-server cedar-admin health >/dev/null || die "The image lacks working management tools. Check your Cedar Server image version."
      log "readiness check passed"
      return 0
    fi
    sleep 1; ((tries--))
  done
  compose logs --tail=50 cedar-server >&2 || true
  die "Cedar did not become ready on http://127.0.0.1:8984/v1/health"
}
validate_archive() {
  local entry
  while IFS= read -r entry; do
    case "$entry" in
      config|config/*) [[ $entry != /* && $entry != *../* && $entry != ../* ]] || die "unsafe archive entry: $entry" ;;
      *) die "archive contains data outside config: $entry" ;;
    esac
  done < <(tar -tzf "$1")
}

while (($#)); do
  case "$1" in
    private|tailscale|caddy|lan) MODE=$1; shift ;;
    install) shift ;;
    update|status|backup|restore)
      COMMAND=$1
      shift
      if [[ $COMMAND == backup || $COMMAND == restore ]] && (($#)) && [[ $1 != --* ]]; then
        COMMAND_ARG=$1
        shift
      fi
      ;;
    --mode) MODE=${2:?missing value for --mode}; shift 2 ;;
    --lan-ip) LAN_IP=${2:?missing LAN IP}; shift 2 ;;
    --domain) DOMAIN=${2:?missing value for --domain}; shift 2 ;;
    --timezone) TIMEZONE=${2:?missing value for --timezone}; shift 2 ;;
    --install-dir) INSTALL_DIR=${2:?missing value for --install-dir}; shift 2 ;;
    --data-dir) DATA_DIR=${2:?missing value for --data-dir}; shift 2 ;;
    --image) IMAGE=${2:?missing value for --image}; shift 2 ;;
    --local-image) LOCAL_IMAGE=1; shift ;;
    --yes) ASSUME_YES=1; shift ;;
    --non-interactive) NON_INTERACTIVE=1; shift ;;
    -h|--help) usage; exit 0 ;;
    *) die "unknown argument: $1" ;;
  esac
done

compose() { docker compose --project-directory "$INSTALL_DIR" "$@"; }

if [[ ${COMMAND:-install} == update ]]; then
  [[ -f "$INSTALL_DIR/docker-compose.yml" ]] || die "no Cedar deployment at $INSTALL_DIR"
  command -v docker >/dev/null || die "Docker is required"
  if [[ $LOCAL_IMAGE == 0 ]]; then compose pull cedar-server; fi
  compose up -d --remove-orphans
  wait_ready
  log "updated; recordings and pairing state remain in $DATA_DIR"
  exit 0
fi
if [[ ${COMMAND:-install} == status ]]; then
  [[ -f "$INSTALL_DIR/docker-compose.yml" ]] || die "no Cedar deployment at $INSTALL_DIR"
  command -v docker >/dev/null || die "Docker is required"
  compose ps
  exit 0
fi
if [[ ${COMMAND:-install} == backup ]]; then
  [[ -d "$DATA_DIR/config" ]] || die "missing config directory: $DATA_DIR/config"
  mkdir -p "$DATA_DIR/backups"
  archive=${COMMAND_ARG:-"$DATA_DIR/backups/cedar-$(date -u +%Y%m%dT%H%M%SZ).tar.gz"}
  [[ "$archive" == *.tar.gz ]] || die "backup path must end in .tar.gz"
  tmp_archive=$(mktemp "$archive.tmp.XXXXXX")
  trap 'rm -f "$tmp_archive"' EXIT
  tar -C "$DATA_DIR" -czf "$tmp_archive" config
  mv -f "$tmp_archive" "$archive"
  chmod 600 "$archive"
  log "configuration backup: $archive"
  exit 0
fi
if [[ ${COMMAND:-install} == restore ]]; then
  archive=${COMMAND_ARG:-}
  [[ -n "$archive" && -f "$archive" ]] || die "restore needs an existing .tar.gz archive"
  [[ "$archive" == *.tar.gz ]] || die "restore accepts only .tar.gz archives"
  [[ -d "$DATA_DIR" ]] || die "data directory does not exist: $DATA_DIR"
  validate_archive "$archive"
  confirm "Stop Cedar and restore $archive into $DATA_DIR/config"
  tmp=$(mktemp -d "$DATA_DIR/.restore.XXXXXX")
  trap 'rm -rf "$tmp"' EXIT
  tar -C "$tmp" --no-same-owner -xzf "$archive"
  [[ -d "$tmp/config" && ! -L "$tmp/config" ]] || die "archive has no safe config directory"
  if find "$tmp/config" -type l -print -quit | grep -q .; then die "refusing symlinks in restore archive"; fi
  if [[ -f "$INSTALL_DIR/docker-compose.yml" ]]; then compose down; fi
  if [[ -e "$DATA_DIR/config" ]]; then
    old_config=$(mktemp -d "$DATA_DIR/config.before-restore.XXXXXX")
    rmdir "$old_config"
    mv "$DATA_DIR/config" "$old_config"
    log "previous config preserved at $old_config"
  fi
  mv "$tmp/config" "$DATA_DIR/config"
  chmod 700 "$DATA_DIR/config"
  if [[ -f "$INSTALL_DIR/docker-compose.yml" ]] && command_exists docker; then compose up -d --remove-orphans; wait_ready; fi
  log "configuration restored"
  exit 0
fi

[[ $(uname -s) == Linux ]] || die "this installer supports Linux hosts only"
case "$MODE" in private|tailscale|caddy|lan) ;; *) die "mode must be private, lan, tailscale, or caddy" ;; esac
if [[ $MODE == lan ]]; then
  [[ $LAN_IP =~ ^(10\.[0-9]{1,3}|192\.168|172\.(1[6-9]|2[0-9]|3[01]))\.[0-9]{1,3}\.[0-9]{1,3}$ ]] || die "lan requires --lan-ip with a private IPv4 address"
  ip -o -4 addr show | awk '{split($4,a,"/"); print a[1]}' | grep -Fxq "$LAN_IP" || die "LAN IP is not assigned to this host"
elif [[ -n $LAN_IP ]]; then die "--lan-ip requires --mode lan"; fi
[[ $PUID =~ ^[1-9][0-9]*$ && $PGID =~ ^[1-9][0-9]*$ ]] || die "Set a non-root numeric PUID and PGID"
[[ $MODE != caddy || -n $DOMAIN ]] || die "--domain is required for caddy mode"
[[ $MODE != caddy || $DOMAIN =~ ^[A-Za-z0-9.-]+$ ]] || die "--domain must be a DNS name, not a URL or port"
if [[ -z $TIMEZONE ]]; then
  TIMEZONE=$(detect_timezone)
  confirm "Use detected timezone $TIMEZONE"
fi
[[ $TIMEZONE =~ ^[A-Za-z0-9_+./-]+$ ]] || die "timezone contains unsupported characters"
if [[ -d /usr/share/zoneinfo && ! -f "/usr/share/zoneinfo/$TIMEZONE" && $TIMEZONE != UTC ]]; then
  die "timezone is not an installed IANA zone: $TIMEZONE"
fi
[[ $IMAGE != *$'\n'* && $IMAGE != *$'\r'* ]] || die "image cannot contain a newline"
[[ $INSTALL_DIR != *$'\n'* && $DATA_DIR != *$'\n'* ]] || die "paths cannot contain a newline"
setup_docker
docker compose version >/dev/null 2>&1 || die "Docker Compose v2 is required"
[[ $(uname -m) == x86_64 || $(uname -m) == aarch64 || $(uname -m) == arm64 ]] || die "unsupported architecture: $(uname -m)"
if [[ $MODE == caddy ]]; then REMOTE_URL="https://$DOMAIN"; fi
if [[ $MODE == tailscale ]]; then
  command_exists tailscale || die "tailscale mode requires the Tailscale CLI; install and authenticate it, then rerun"
  TAILSCALE_DNS=$(tailscale_dns_name)
  REMOTE_URL="https://${TAILSCALE_DNS}"
fi

mkdir -p "$INSTALL_DIR" "$DATA_DIR/config" "$DATA_DIR/recordings"
chmod 700 "$DATA_DIR/config" "$DATA_DIR/recordings"
available_kb=$(df -Pk "$DATA_DIR" | awk 'NR==2 {print $4}')
[[ $available_kb =~ ^[0-9]+$ && $available_kb -ge 5242880 ]] || die "at least 5 GiB free space is required at $DATA_DIR"
running=$(docker ps --format '{{.Names}}')
existing_service() {
  [[ -f "$INSTALL_DIR/docker-compose.yml" ]] && grep -Fxq "$1" <<<"$running" &&
    [[ $(docker inspect --format '{{index .Config.Labels "com.docker.compose.project.working_dir"}}' "$1") == "$INSTALL_DIR" ]]
}
if ! existing_service cedar-server && command -v ss >/dev/null && ss -H -ltn '( sport = :8984 )' 2>/dev/null | grep -q .; then
  die "localhost port 8984 is already in use"
fi
if [[ $MODE == caddy ]] && ! existing_service cedar-server-caddy && command -v ss >/dev/null; then
  for proxy_port in 80 443; do
    ss -H -ltn "( sport = :$proxy_port )" 2>/dev/null | grep -q . && die "port $proxy_port is already in use for Caddy"
  done
fi

if [[ $ASSUME_YES != 1 ]]; then
  if [[ $NON_INTERACTIVE == 1 ]]; then die "confirmation required; add --yes"; fi
  printf 'Install Cedar Server in %s (data: %s, mode: %s)? [y/N] ' "$INSTALL_DIR" "$DATA_DIR" "$MODE"
  read -r answer
  [[ $answer == y || $answer == Y ]] || die "cancelled"
fi

compose_tmp=$(mktemp "$INSTALL_DIR/docker-compose.yml.XXXXXX")
caddy_tmp=$(mktemp "$INSTALL_DIR/Caddyfile.XXXXXX")
cleanup() { rm -f "$compose_tmp" "$caddy_tmp"; }
trap cleanup EXIT
cat >"$compose_tmp" <<EOF
services:
  cedar-server:
    image: ${IMAGE}
    container_name: cedar-server
    restart: unless-stopped
    ports:
      - "127.0.0.1:8984:8984"
EOF
if [[ $MODE == lan ]]; then printf '      - "%s:8984:8984"\n' "$LAN_IP" >>"$compose_tmp"; fi
cat >>"$compose_tmp" <<EOF
    environment:
      TZ: ${TIMEZONE}
      PUID: "${PUID}"
      PGID: "${PGID}"
      CEDAR_SERVER_NAME: Cedar Server
      CEDAR_REMOTE_URL: "${REMOTE_URL}"
EOF
if [[ $MODE == caddy ]]; then
  cat >>"$compose_tmp" <<EOF
    volumes:
      - ${DATA_DIR}/config:/config
      - ${DATA_DIR}/recordings:/recordings
  caddy:
    image: caddy:2-alpine
    container_name: cedar-server-caddy
    restart: unless-stopped
    depends_on:
      - cedar-server
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./Caddyfile:/etc/caddy/Caddyfile:ro
      - caddy_data:/data
      - caddy_config:/config

volumes:
  caddy_data:
  caddy_config:
EOF
  cat >"$caddy_tmp" <<EOF
${DOMAIN} {
  encode gzip
  reverse_proxy cedar-server:8984
}
EOF
else
  cat >>"$compose_tmp" <<EOF
    volumes:
      - ${DATA_DIR}/config:/config
      - ${DATA_DIR}/recordings:/recordings
EOF
fi

docker compose --project-directory "$INSTALL_DIR" -f "$compose_tmp" config --quiet
if [[ -f "$INSTALL_DIR/docker-compose.yml" ]]; then
  cp -p "$INSTALL_DIR/docker-compose.yml" "$INSTALL_DIR/docker-compose.yml.previous"
  log "previous compose saved as $INSTALL_DIR/docker-compose.yml.previous"
fi
if [[ -f "$INSTALL_DIR/install.sh" && ! "$0" -ef "$INSTALL_DIR/install.sh" ]]; then
  cp -p "$INSTALL_DIR/install.sh" "$INSTALL_DIR/install.sh.previous"
fi
mv "$compose_tmp" "$INSTALL_DIR/docker-compose.yml"
if [[ $MODE == caddy ]]; then mv "$caddy_tmp" "$INSTALL_DIR/Caddyfile"; else rm -f "$caddy_tmp"; fi
chmod 600 "$INSTALL_DIR/docker-compose.yml" "$INSTALL_DIR/Caddyfile" 2>/dev/null || true
if [[ ! "$0" -ef "$INSTALL_DIR/install.sh" ]]; then
  cp -p "$0" "$INSTALL_DIR/install.sh"
  chmod 700 "$INSTALL_DIR/install.sh"
fi

if [[ $MODE == tailscale ]]; then
  tailscale serve --bg http://127.0.0.1:8984 >/dev/null || die "Tailscale Serve could not be configured"
fi

if [[ $LOCAL_IMAGE == 0 ]]; then compose pull cedar-server; else docker image inspect "$IMAGE" >/dev/null; fi
compose up -d --remove-orphans
wait_ready
log "Cedar Server is running on localhost:8984 ($MODE mode)."
case "$MODE" in
  lan)
    log "Pair with http://$LAN_IP:8984 on your trusted home network."
    if [[ -e /etc/avahi/services/cedar-dvr.service ]] && ! grep -q "Generated by Cedar installer" /etc/avahi/services/cedar-dvr.service; then
      log "Preserved existing Avahi service. Verify discovery or enter the address above."
    elif [[ -d /etc/avahi/services && -w /etc/avahi/services ]]; then
      server_id=$(curl -fsS http://127.0.0.1:8984/v1/health | sed -n 's/.*"serverID"[[:space:]]*:[[:space:]]*"\([a-fA-F0-9-]*\)".*/\1/p')
      if [[ $server_id =~ ^[a-fA-F0-9-]{36}$ ]]; then
        cat >/etc/avahi/services/cedar-dvr.service <<EOF
<?xml version="1.0" standalone="no"?>
<!DOCTYPE service-group SYSTEM "avahi-service.dtd">
<!-- Generated by Cedar installer -->
<service-group>
  <name replace-wildcards="yes">Cedar Server on %h</name>
  <service>
    <type>_cedardvr._tcp</type><port>8984</port>
    <txt-record>id=$server_id</txt-record><txt-record>host=$LAN_IP</txt-record>
    <txt-record>port=8984</txt-record><txt-record>version=1</txt-record>
  </service>
</service-group>
EOF
        chmod 644 /etc/avahi/services/cedar-dvr.service
      fi
    else log "Install avahi-daemon for automatic discovery, or enter the address above."; fi
    ;;
  private) log "Use a private LAN/VPN tunnel to reach 127.0.0.1:8984; no public address was created." ;;
  tailscale)
    log "Tailscale Serve status:"
    tailscale serve status || true
    log "Use the HTTPS hostname above on each tailnet client."
    ;;
  caddy) log "Caddy will obtain HTTPS for https://${DOMAIN}; ensure DNS points here and ports 80/443 reach this host." ;;
esac
if [[ $MODE != lan && -f "$INSTALL_DIR/docker-compose.yml.previous" ]] &&
   grep -q 'Generated by Cedar installer' /etc/avahi/services/cedar-dvr.service 2>/dev/null; then
  rm -f /etc/avahi/services/cedar-dvr.service
fi
if [[ -n $REMOTE_URL ]]; then
  if curl --fail --silent --max-time 6 "$REMOTE_URL/v1/health" >/dev/null; then
    log "Open $REMOTE_URL/admin to pair a device."
  else
    log "Cedar is ready locally. HTTPS is still pending. Check DNS, proxy status and TLS before pairing."
  fi
fi
if [[ -t 1 && $NON_INTERACTIVE == 0 ]]; then docker exec cedar-server cedar-admin pair; fi
log "Pair without restarting: docker exec cedar-server cedar-admin pair"
log "Update: $0 update   Backup: $0 backup   Recovery: $0 restore <archive>"
