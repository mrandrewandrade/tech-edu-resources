#!/usr/bin/env bash
set -u

student_user=""
if [[ "${1:-}" == "--student-user" ]]; then
  student_user="${2:-}"
fi

pass=0
fail=0
check() {
  local label="$1"
  shift
  if "$@" >/dev/null 2>&1; then
    printf 'PASS  %s\n' "$label"
    pass=$((pass + 1))
  else
    printf 'FAIL  %s\n' "$label"
    fail=$((fail + 1))
  fi
}

echo "TEJ BeagleBone offline audit"
echo "Model: $(tr -d '\0' </proc/device-tree/model 2>/dev/null || echo unknown)"
echo "Kernel: $(uname -r)"
echo

check "boot lock enabled" systemctl is-enabled --quiet tej-offline-lock.service
check "boot lock active" systemctl is-active --quiet tej-offline-lock.service
check "enforcement program is root-owned" test "$(stat -c '%U:%G:%a' /usr/local/sbin/tej-offline-enforce 2>/dev/null)" = "root:root:755"
check "wireless udev block installed" test -f /etc/udev/rules.d/90-tej-block-wireless.rules
check "Wi-Fi access-point service masked" test "$(systemctl is-enabled hostapd.service 2>/dev/null)" = "masked"

if command -v nft >/dev/null 2>&1; then
  check "nftables offline policy loaded" nft list table inet tej_offline
else
  check "iptables offline policy loaded" iptables -C OUTPUT -j TEJ_OFFLINE_OUT
fi

wireless_up=0
for interface_path in /sys/class/net/wlan* /sys/class/net/wl*; do
  [[ -e "$interface_path" ]] || continue
  state=$(cat "$interface_path/operstate" 2>/dev/null || echo unknown)
  printf 'INFO  wireless interface %s state=%s\n' "$(basename "$interface_path")" "$state"
  [[ "$state" == "up" ]] && wireless_up=1
done
if [[ $wireless_up -eq 0 ]]; then
  echo "PASS  no wireless interface is up"
  pass=$((pass + 1))
else
  echo "FAIL  a wireless interface is up"
  fail=$((fail + 1))
fi

if command -v rfkill >/dev/null 2>&1 && rfkill list wifi 2>/dev/null | grep -q "Soft blocked: no"; then
  echo "FAIL  a Wi-Fi radio is not soft blocked"
  fail=$((fail + 1))
else
  echo "PASS  Wi-Fi radios are blocked or absent"
  pass=$((pass + 1))
fi

if [[ -n "$student_user" ]]; then
  if ! id "$student_user" >/dev/null 2>&1; then
    echo "FAIL  student account not found: $student_user"
    fail=$((fail + 1))
  elif id -nG "$student_user" | tr ' ' '\n' | grep -Eq '^(sudo|wheel|adm|netdev)$'; then
    echo "FAIL  student account still has an administrative or network group"
    fail=$((fail + 1))
  else
    echo "PASS  student account has no administrative or network group"
    pass=$((pass + 1))
  fi
  check "student sudo deny is root-owned" test "$(stat -c '%U:%G:%a' /etc/sudoers.d/99-tej-student-no-sudo 2>/dev/null)" = "root:root:440"
fi

echo
ip -brief link 2>/dev/null || true
echo
echo "Result: $pass passed, $fail failed"
[[ $fail -eq 0 ]]
