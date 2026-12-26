#!/usr/bin/env bash
# SessionStart hook: prints the questions in QUESTIONS.md that are due today, so that
# Claude asks them first (rules: CLAUDE.md, section 7). If none are due, it says so in one
# line: a missing message then always means that the hook didn't run.
# Uses only date, awk and sort, so it runs in the cloud, on macOS and in Git Bash on Windows.

file="${CLAUDE_PROJECT_DIR:-.}/QUESTIONS.md"
[ -f "$file" ] || exit 0
today=$(date +%F)

# Answers given in the learning app must be taken over before anything is asked again.
if [ -f "${CLAUDE_PROJECT_DIR:-.}/learning-app/sync.json" ]; then
  echo "Learning app: before you ask review questions, take over the answers and hints saved there (CLAUDE.md, section 11)."
fi

# Active rows look like: | Q01 | 2026-12-26 | 0/3 | 06 | question | last result |
# A | inside a question is written \| there. ISO dates sort and compare correctly as text.
# A broken date becomes 0000-00-00, so that the question is due and can't disappear unnoticed.
# "## Done" ends the active list.
active=$(awk -F'|' '
  { sub(/\r$/, ""); gsub(/\\\|/, "\001") }
  /^## Done/ { exit }
  $2 ~ /^ *Q[0-9]+ *$/ {
    for (i = 2; i <= 6; i++) { sub(/^[ \t]+/, "", $i); sub(/[ \t]+$/, "", $i); gsub(/\001/, "|", $i) }
    if ($3 !~ /^[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]$/) $3 = "0000-00-00"
    printf "%s\t%s\t%s\t%s\t%s\n", $3, $2, $4, $5, $6
  }' "$file" | sort)
due=$(printf '%s\n' "$active" | awk -F'\t' -v today="$today" '$1 != "" && $1 <= today')

if [ -z "$due" ]; then
  next=$(printf '%s\n' "$active" | head -n 1 | cut -f 1)
  echo "Review questions from QUESTIONS.md: none due today ($today).${next:+ Next one: $next.}"
  exit 0
fi

total=$(printf '%s\n' "$due" | wc -l | tr -d ' ')
echo "Review questions from QUESTIONS.md: $total due today ($today)."
echo "Follow CLAUDE.md section 7: ask up to 4 of them in your first reply, from different projects if possible, with no hints or answers before an attempt. Leave out any that were already asked in this conversation today."
printf '%s\n' "$due" | head -n 8 | awk -F'\t' '{
  note = ($1 == "0000-00-00") ? ", broken date: fix this row" : ""
  printf "- %s (project %s, %s correct%s): %s\n", $2, $4, $3, note, $5
}'
exit 0
