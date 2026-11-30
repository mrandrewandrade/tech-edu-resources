#!/usr/bin/env bash
set -euo pipefail

usage() {
  cat <<'EOF'
Usage:
  sudo bash lock-beaglebone-offline.sh \
    --teacher-user TEACHER --student-user STUDENT --apply

Run this from a physical console or the BeagleBone USB connection, never over
Wi-Fi. Without --apply the script only prints the checks and planned changes.
EOF
}

teacher_user=""
student_user=""
apply=0

while (($#)); do
  case "$1" in
    --teacher-user) teacher_user="${2:-}"; shift 2 ;;
    --student-user) student_user="${2:-}"; shift 2 ;;
    --apply) apply=1; shift ;;
    -h|--help) usage; exit 0 ;;
    *) echo "Unknown option: $1" >&2; usage >&2; exit 2 ;;
  esac
done

if [[ $EUID -ne 0 ]]; then
  echo "Run with sudo or as root." >&2
  exit 1
fi
if [[ -z "$teacher_user" || -z "$student_user" ]]; then
  usage >&2
  exit 2
fi
if [[ "$teacher_user" == "$student_user" ]]; then
  echo "Teacher and student accounts must be different." >&2
  exit 1
fi
for account_name in "$teacher_user" "$student_user"; do
  if [[ ! "$account_name" =~ ^[a-z_][a-z0-9_-]*[$]?$ ]]; then
    echo "Unsupported account name: $account_name" >&2
    exit 1
  fi
done
id "$teacher_user" >/dev/null 2>&1 || { echo "Teacher account not found: $teacher_user" >&2; exit 1; }
id "$student_user" >/dev/null 2>&1 || { echo "Student account not found: $student_user" >&2; exit 1; }

if [[ "$teacher_user" != "root" ]] && ! id -nG "$teacher_user" | tr ' ' '\n' | grep -Eq '^(sudo|wheel)$'; then
  echo "The teacher account must already be in sudo or wheel before this lock is applied." >&2
  exit 1
fi

if ! command -v nft >/dev/null 2>&1 && ! command -v iptables >/dev/null 2>&1; then
  echo "Neither nft nor iptables is installed. Prepare the reference image before going offline." >&2
  exit 1
fi
command -v visudo >/dev/null 2>&1 || { echo "visudo is required before the lock can be applied." >&2; exit 1; }

echo "Board model: $(tr -d '\0' </proc/device-tree/model 2>/dev/null || echo unknown)"
echo "Teacher account: $teacher_user"
echo "Student account: $student_user"
echo "Interactive accounts:"
awk -F: '$3 >= 1000 && $3 < 65534 && $7 !~ /(nologin|false)$/ {print "  " $1 " (uid " $3 ")"}' /etc/passwd
echo
echo "Planned controls:"
echo "  1. Keep loopback and the BeagleBone USB gadget subnets available."
echo "  2. Reject every other outbound IPv4 and IPv6 connection."
echo "  3. Block Wi-Fi radios and disable Wi-Fi supplicants at boot."
echo "  4. Make NetworkManager leave Wi-Fi devices unmanaged."
echo "  5. Remove $student_user from sudo, wheel, adm, and netdev."
echo "  6. Add an explicit sudo deny for $student_user."
echo "  7. Install a boot-time enforcement service and a root-owned audit tool."

if [[ $apply -ne 1 ]]; then
  echo
  echo "Dry run only. Re-run with --apply after checking the accounts above."
  exit 0
fi

install -d -m 0700 /var/lib/tej-offline-lock
install -d -m 0755 /etc/NetworkManager/conf.d
install -d -m 0755 /etc/udev/rules.d
install -d -m 0755 /etc/sudoers.d

cat >/etc/NetworkManager/conf.d/90-tej-offline.conf <<'EOF'
[keyfile]
unmanaged-devices=type:wifi
EOF
chmod 0644 /etc/NetworkManager/conf.d/90-tej-offline.conf

cat >/etc/udev/rules.d/90-tej-block-wireless.rules <<'EOF'
ACTION=="add|change", SUBSYSTEM=="net", KERNEL=="wl*", RUN+="/usr/bin/rfkill block wifi"
EOF
chmod 0644 /etc/udev/rules.d/90-tej-block-wireless.rules

cat >/usr/local/sbin/tej-offline-enforce <<'EOF'
#!/usr/bin/env bash
set -euo pipefail

command -v rfkill >/dev/null 2>&1 && rfkill block wifi || true
command -v nmcli >/dev/null 2>&1 && nmcli radio wifi off || true

for interface_path in /sys/class/net/wlan* /sys/class/net/wl*; do
  [[ -e "$interface_path" ]] || continue
  ip link set "$(basename "$interface_path")" down 2>/dev/null || true
done

if command -v nft >/dev/null 2>&1; then
  nft delete table inet tej_offline 2>/dev/null || true
  nft -f - <<'NFT'
table inet tej_offline {
  chain output {
    type filter hook output priority -50; policy drop;
    oifname "lo" accept
    ct state established,related accept
    oifname "usb0" ip daddr 192.168.7.0/24 accept
    oifname "usb1" ip daddr 192.168.6.0/24 accept
    oifname "usb0" ip6 daddr fe80::/10 accept
    oifname "usb1" ip6 daddr fe80::/10 accept
    oifname { "usb0", "usb1" } udp sport 68 udp dport 67 accept
  }
}
NFT
else
  iptables -N TEJ_OFFLINE_OUT 2>/dev/null || iptables -F TEJ_OFFLINE_OUT
  iptables -C OUTPUT -j TEJ_OFFLINE_OUT 2>/dev/null || iptables -I OUTPUT 1 -j TEJ_OFFLINE_OUT
  iptables -A TEJ_OFFLINE_OUT -o lo -j RETURN
  iptables -A TEJ_OFFLINE_OUT -m conntrack --ctstate ESTABLISHED,RELATED -j RETURN
  iptables -A TEJ_OFFLINE_OUT -o usb0 -d 192.168.7.0/24 -j RETURN
  iptables -A TEJ_OFFLINE_OUT -o usb1 -d 192.168.6.0/24 -j RETURN
  iptables -A TEJ_OFFLINE_OUT -o usb0 -p udp --sport 68 --dport 67 -j RETURN
  iptables -A TEJ_OFFLINE_OUT -o usb1 -p udp --sport 68 --dport 67 -j RETURN
  iptables -A TEJ_OFFLINE_OUT -j REJECT
  if command -v ip6tables >/dev/null 2>&1; then
    ip6tables -N TEJ_OFFLINE_OUT 2>/dev/null || ip6tables -F TEJ_OFFLINE_OUT
    ip6tables -C OUTPUT -j TEJ_OFFLINE_OUT 2>/dev/null || ip6tables -I OUTPUT 1 -j TEJ_OFFLINE_OUT
    ip6tables -A TEJ_OFFLINE_OUT -o lo -j RETURN
    ip6tables -A TEJ_OFFLINE_OUT -m conntrack --ctstate ESTABLISHED,RELATED -j RETURN
    ip6tables -A TEJ_OFFLINE_OUT -o usb0 -d fe80::/10 -j RETURN
    ip6tables -A TEJ_OFFLINE_OUT -o usb1 -d fe80::/10 -j RETURN
    ip6tables -A TEJ_OFFLINE_OUT -j REJECT
  fi
fi
EOF
chmod 0755 /usr/local/sbin/tej-offline-enforce

cat >/etc/systemd/system/tej-offline-lock.service <<'EOF'
[Unit]
Description=TEJ offline-only BeagleBone network lock
After=local-fs.target
Before=network-pre.target
Wants=network-pre.target

[Service]
Type=oneshot
ExecStart=/usr/local/sbin/tej-offline-enforce
RemainAfterExit=yes

[Install]
WantedBy=multi-user.target
EOF
chmod 0644 /etc/systemd/system/tej-offline-lock.service

for unit in wpa_supplicant.service wpa_supplicant@.service iwd.service hostapd.service; do
  systemctl mask "$unit" >/dev/null 2>&1 || true
done

for group_name in sudo wheel adm netdev; do
  if getent group "$group_name" >/dev/null 2>&1; then
    gpasswd -d "$student_user" "$group_name" >/dev/null 2>&1 || true
  fi
done

sudoers_tmp=$(mktemp)
printf '%s ALL=(ALL:ALL) !ALL\n' "$student_user" >"$sudoers_tmp"
visudo -cf "$sudoers_tmp" >/dev/null
install -m 0440 "$sudoers_tmp" /etc/sudoers.d/99-tej-student-no-sudo
rm -f "$sudoers_tmp"

install -m 0755 "$(dirname "$0")/audit-beaglebone-offline.sh" /usr/local/sbin/tej-offline-audit
systemctl daemon-reload
udevadm control --reload-rules >/dev/null 2>&1 || true
systemctl enable tej-offline-lock.service >/dev/null
systemctl start tej-offline-lock.service

echo
echo "Offline lock applied. Reboot, then run:"
echo "  sudo /usr/local/sbin/tej-offline-audit --student-user $student_user"
echo "Keep the rollback script on the teacher USB only."
