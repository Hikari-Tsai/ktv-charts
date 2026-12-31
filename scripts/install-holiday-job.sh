#!/bin/bash
# Run scripts/update-holiday.sh every day at 10:30 with launchd (macOS).
# If the Mac is asleep then, it runs when it wakes; if it is off, that day is skipped.
#
#   scripts/install-holiday-job.sh              # install or update the job
#   scripts/install-holiday-job.sh --uninstall  # remove it
#
# Log: ~/Library/Logs/ktv-charts-holiday.log
set -euo pipefail

label="io.github.hikari-tsai.ktv-charts.holiday"
plist="$HOME/Library/LaunchAgents/$label.plist"
script="$(cd "$(dirname "$0")" && pwd)/update-holiday.sh"
log="$HOME/Library/Logs/ktv-charts-holiday.log"
python="$(command -v python3)"
domain="gui/$(id -u)"

launchctl bootout "$domain/$label" 2>/dev/null || true
if [[ "${1:-}" == "--uninstall" ]]; then
  rm -f "$plist"
  echo "Removed $label."
  exit 0
fi

mkdir -p "$(dirname "$plist")" "$(dirname "$log")"
cat > "$plist" <<EOF
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key><string>$label</string>
  <key>ProgramArguments</key>
  <array><string>/bin/bash</string><string>$script</string></array>
  <key>EnvironmentVariables</key>
  <dict>
    <key>PATH</key><string>$(dirname "$python"):/usr/bin:/bin</string>
    <key>KTV_HOLIDAY_PYTHON</key><string>$python</string>
  </dict>
  <key>StartCalendarInterval</key>
  <dict><key>Hour</key><integer>10</integer><key>Minute</key><integer>30</integer></dict>
  <key>StandardOutPath</key><string>$log</string>
  <key>StandardErrorPath</key><string>$log</string>
</dict>
</plist>
EOF
plutil -lint "$plist" >/dev/null
launchctl bootstrap "$domain" "$plist"
echo "Installed $label: daily at 10:30, log in $log"
echo "Run it now with: launchctl kickstart $domain/$label"
