#!/bin/bash
# Fetch Holiday's charts from this Mac and push them to GitHub.
#
# Holiday's server stopped answering GitHub's runners on 2026-12-23. The Action now gives up
# after the first chart times out, and this script, run daily by launchd, does the fetch.
# It works in its own clone, so the checkout you edit in is never touched. It commits only
# when a chart actually changed (about once a week); that push starts the Action, which
# looks up the new songs and deploys the site.
#
#   scripts/update-holiday.sh            # fetch, commit and push if changed
#   scripts/update-holiday.sh --dry-run  # fetch and show what changed, push nothing
#
# Set up the daily run with scripts/install-holiday-job.sh.

main() {
  set -euo pipefail
  local dry_run=0
  [[ "${1:-}" == "--dry-run" ]] && dry_run=1

  local repo="${KTV_HOLIDAY_CLONE:-$HOME/Library/Application Support/ktv-charts-holiday/repo}"
  local remote="${KTV_HOLIDAY_REMOTE:-git@github.com:Hikari-Tsai/ktv-charts.git}"
  local python="${KTV_HOLIDAY_PYTHON:-$(command -v python3)}"

  echo "== $(date '+%F %T') Holiday update"
  if [[ ! -d "$repo/.git" ]]; then
    mkdir -p "$(dirname "$repo")"
    git clone -q "$remote" "$repo"
  fi
  cd "$repo"
  # This clone belongs to the script, so it is simply reset to the latest main.
  git fetch -q origin main
  git reset -q --hard origin/main
  git clean -qfd -- site/data data/history

  "$python" -m scraper holiday

  # Only the fetch times change on most days; anything else means a new or corrected chart.
  if "$python" - <<'EOF'
import json, subprocess, sys
def charts(text):
    data = json.loads(text)
    return [{k: v for k, v in c.items() if k != "fetched_at"} for c in data.get("charts", [])]
old = subprocess.run(["git", "show", "HEAD:site/data/holiday.json"], capture_output=True, text=True).stdout
new = open("site/data/holiday.json", encoding="utf-8").read()
sys.exit(1 if charts(old or '{"charts": []}') != charts(new) else 0)
EOF
  then
    echo "No chart changes."
    git reset -q --hard
    git clean -qfd -- site/data data/history
    return 0
  fi

  git add site/data/holiday.json data/history/holiday
  git diff --cached --stat
  if (( dry_run )); then
    echo "Dry run: not committing."
    git reset -q --hard
    git clean -qfd -- site/data data/history
    return 0
  fi
  git commit -q -m "Update Holiday rankings $(TZ=Asia/Taipei date +%F) (fetched in Taiwan)"
  git reset -q --hard  # drop the other files the scraper rewrote (index.json, annotations)

  local attempt
  for attempt in 1 2 3 4 5; do
    # -X theirs keeps this commit's Holiday files if the Action changed them meanwhile.
    if git pull -q --rebase -X theirs origin main && git push -q origin HEAD:main; then
      echo "Pushed $(git rev-parse --short HEAD)."
      return 0
    fi
    git rebase --abort 2>/dev/null || true
    echo "Push attempt $attempt failed; retrying in $((attempt * 20))s."
    sleep $((attempt * 20))
  done
  return 1
}

# Everything runs inside main, so bash has read the whole script before git touches any file.
main "$@"
