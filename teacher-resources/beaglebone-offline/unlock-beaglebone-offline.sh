#!/usr/bin/env bash
set -euo pipefail

if [[ $EUID -ne 0 ]]; then
  echo "Run with sudo or as root." >&2
  exit 1
fi

systemctl disable --now tej-offline-lock.service >/dev/null 2>&1 || true
rm -f /etc/systemd/system/tej-offline-lock.service
rm -f /usr/local/sbin/tej-offline-enforce /usr/local/sbin/tej-offline-audit
rm -f /etc/NetworkManager/conf.d/90-tej-offline.conf
rm -f /etc/udev/rules.d/90-tej-block-wireless.rules

for unit in wpa_supplicant.service wpa_supplicant@.service iwd.service hostapd.service; do
  systemctl unmask "$unit" >/dev/null 2>&1 || true
done

if command -v nft >/dev/null 2>&1; then
  nft delete table inet tej_offline 2>/dev/null || true
else
  iptables -D OUTPUT -j TEJ_OFFLINE_OUT 2>/dev/null || true
  iptables -F TEJ_OFFLINE_OUT 2>/dev/null || true
  iptables -X TEJ_OFFLINE_OUT 2>/dev/null || true
  if command -v ip6tables >/dev/null 2>&1; then
    ip6tables -D OUTPUT -j TEJ_OFFLINE_OUT 2>/dev/null || true
    ip6tables -F TEJ_OFFLINE_OUT 2>/dev/null || true
    ip6tables -X TEJ_OFFLINE_OUT 2>/dev/null || true
  fi
fi

systemctl daemon-reload
udevadm control --reload-rules >/dev/null 2>&1 || true
echo "TEJ offline lock removed. No user was added back to sudo or network groups."
