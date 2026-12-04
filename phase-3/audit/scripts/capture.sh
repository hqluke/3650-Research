#!/usr/bin/env bash
# Takes the phone and desktop screenshots of both flows and the component states page.
# Needs chrome-devtools-axi and the prototype served locally:
#   python3 -m http.server 8791 --directory phase-3/phase3_prototype
set -euo pipefail
cd "$(dirname "$0")/.."
B=http://localhost:8791 C="now=2026-12-10T09:30&reset&v=$(date +%s)"

shot() { chrome-devtools-axi screenshot "$1" "${@:2}" >/dev/null; }
run() { chrome-devtools-axi eval "() => { $1; return 1 }" >/dev/null; sleep 0.5; }
open() { chrome-devtools-axi open "$1" >/dev/null; sleep 1.5; }
fill="const f=document.querySelector('#booking-form'); f.querySelector('[name=holes]:not(:disabled)')?.click(); f.querySelector('[name=cart][value=no]').click(); f.name.value='Test Golfer'; f.email.value='test@example.com'"

for size in desktop:1280x900 phone:390x844; do
  dir=screenshots/${size%%:*}; mkdir -p "$dir"
  chrome-devtools-axi emulate --viewport "${size#*:}x1" >/dev/null
  # Flow 1: find a time, review and pay, booked. Saturday at Valley View is the T1 answer.
  open "$B/?$C&date=2026-12-12"
  [[ $size == phone* ]] && run "document.querySelector('#filters-toggle').click()"
  shot "$dir/1-find.png"
  [[ $size == phone* ]] && run "document.querySelector('#filters-toggle').click()"
  run "[...document.querySelectorAll('.tee-card')].find(c => /1:10 PM/.test(c.textContent) && /Valley View/.test(c.textContent) && /18/.test(c.textContent)).click()"
  run "document.querySelector('#pay-button').click()"
  shot "$dir/2-review-errors.png" --full-page
  run "$fill"; run "document.querySelector('#pay-button').click()"; sleep 2.5
  shot "$dir/3-booked.png" --full-page
  # Flow 2: my tee times, cancel, cancelled. VV-48213 is the T2 answer.
  open "$B/my-tee-times.html?$C"
  shot "$dir/4-my-tee-times.png" --full-page
  run "[...document.querySelectorAll('.trip')].find(t => t.textContent.includes('VV-48213')).querySelector('[data-cancel]').click()"
  shot "$dir/5-cancel.png" --full-page
  run "document.querySelector('#cancel-button').click()"; sleep 2.5
  shot "$dir/6-cancelled.png"
done

chrome-devtools-axi emulate --viewport 1100x900x1 >/dev/null
open "$B/states.html?v=$(date +%s)"
shot screenshots/states.png --full-page
# One picture per component, for the report: hide everything but that section's heading and table.
for id in buttons chips fields cancel; do
  open "$B/states.html?v=$(date +%s)"
  run "const h=document.getElementById('$id'); for (const x of document.querySelectorAll('.site-header, .site-footer')) x.style.display='none'; for (const el of document.querySelector('main').children) el.style.display = (el===h || el===h.nextElementSibling) ? '' : 'none'"
  shot "screenshots/states-$id.png" --full-page
done
echo "Screenshots written to phase-3/audit/screenshots"
