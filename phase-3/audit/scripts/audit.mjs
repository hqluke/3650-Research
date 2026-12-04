// Runs axe on every screen and error state at phone and desktop width, measures target sizes,
// lists the live regions, and takes the flow screenshots. Writes the results into phase-3/audit/.
// Needs chrome-devtools-axi and the prototype served locally:
//   python3 -m http.server 8791 --directory phase-3/phase3_prototype
// Run: node phase-3/audit/scripts/audit.mjs
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const here = new URL('.', import.meta.url);
const out = new URL('../', here);
const B = 'http://localhost:8791', CLOCK = 'now=2026-12-10T09:30';
// v= makes every page URL new, so the browser can't hand back a cached copy of an older version.
const RUN = Date.now();
const url = (page, extra = '') => `${B}/${page}?${CLOCK}${extra}&v=${RUN}`;
const strip = f => readFileSync(new URL(f, here), 'utf8').replace(/^\/\/.*\n/gm, '');
const AXE = strip('axe-check.js'), MEASURE = strip('measure-targets.js');
const today = new Date().toISOString().slice(0, 10);

const axi = (...args) => execFileSync('chrome-devtools-axi', args, { encoding: 'utf8' });
const sleep = ms => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
const open = u => { axi('open', u); sleep(1200); };
const run = js => { axi('eval', `() => { ${js}; return 1 }`); sleep(400); };
// axi JSON-encodes the result, and some scripts return JSON strings, so unwrap until it isn't a string.
const evalJson = js => {
  let v = JSON.parse(axi('eval', js).match(/^result: (.*)$/m)[1]);
  while (typeof v === 'string') { try { v = JSON.parse(v); } catch { break; } }
  return v;
};
const text = sel => evalJson(`() => JSON.stringify(document.querySelector('${sel}')?.textContent.trim() ?? '')`);

// Each screen is a function that gets the page into that state from a fresh, reset tab.
const fill = "const f = document.querySelector('#booking-form'); f.querySelector('[name=holes]:not(:disabled)')?.click(); f.querySelector('[name=cart][value=no]').click(); f.name.value = 'Test Golfer'; f.email.value = 'test@example.com'";
const pick = "document.querySelector('.tee-card').click()";
const screens = [
  ['Find a tee time', () => open(url('', '&reset'))],
  ['No course picked (error)', () => { open(url('', '&reset')); run("document.querySelectorAll('input[name=courses]').forEach(b => b.click())"); }],
  ['No times match (empty state)', () => open(url('', '&reset&date=2026-12-10&holes=18&players=4&tod=morning&courses=dp'))],
  ['Review with every error showing', () => { open(url('', '&reset')); run(pick); run("document.querySelector('#pay-button').click()"); }],
  ['Payment failed', () => { open(url('', '&reset&controls')); run(pick); run(fill); run("document.querySelector('[name=outcome][value=network]').click(); document.querySelector('#pay-button').click()"); sleep(2500); }],
  ["You're booked", () => { open(url('', '&reset')); run(pick); run(fill); run("document.querySelector('#pay-button').click()"); sleep(2500); }],
  ['My tee times', () => open(url('my-tee-times.html', '&reset'))],
  ['Cancel your tee time?', () => { open(url('my-tee-times.html', '&reset')); run("document.querySelector('[data-cancel]').click()"); }],
  ['Cancel failed', () => { open(url('my-tee-times.html', '&reset&controls')); run("document.querySelector('[data-cancel]').click()"); run("document.querySelector('[name=outcome][value=network]').click(); document.querySelector('#cancel-button').click()"); sleep(2500); }],
  ['Tee time cancelled', () => { open(url('my-tee-times.html', '&reset')); run("document.querySelector('[data-cancel]').click()"); run("document.querySelector('#cancel-button').click()"); sleep(2500); }],
  ['Sign in with errors', () => { open(url('sign-in.html', '&reset')); run("document.querySelector('#signin-form [type=submit]').click()"); }],
  ['Create an account', () => open(url('sign-in.html', '&reset') + '#create')],
  ['Reset your password', () => open(url('sign-in.html', '&reset') + '#forgot')],
  ['Rules and policies', () => open(url('rules.html', '&reset'))],
  ['Component states page', () => open(`${B}/states.html?v=${RUN}`)],
];

// Checks that each scripted state really happened, so a broken selector can't produce a clean result.
const expect = {
  'No course picked (error)': () => text('#courses-error').startsWith('Pick at least one'),
  'No times match (empty state)': () => /No tee times|no tee times/.test(text('#results-heading') + text('main')),
  'Review with every error showing': () => !evalJson("() => JSON.stringify(document.querySelector('#error-summary').hidden)"),
  'Payment failed': () => text('#pay-alert').length > 0,
  "You're booked": () => !evalJson("() => JSON.stringify(document.querySelector('#step-done').hidden)"),
  'Cancel failed': () => text('#cancel-alert').length > 0,
  'Tee time cancelled': () => !evalJson("() => JSON.stringify(document.querySelector('#view-cancelled').hidden)"),
  'Sign in with errors': () => text('#signin-email-error').length > 0,
};

// Scripts and styles load without v=, so refetch them past the cache before measuring anything.
open(`${B}/states.html`);
run("Promise.all(['styles.css', 'core.js', 'book.js', 'trips.js', 'signin.js'].map(f => fetch(f, { cache: 'reload' })))");
sleep(1000);

const axeRows = [], labelRows = [], sizeRows = [], liveRows = new Map();
for (const width of [390, 1280]) {
  axi('emulate', '--viewport', `${width}x900x1`);
  for (const [name, go] of screens) {
    go();
    if (expect[name] && !expect[name]()) throw new Error(`State "${name}" didn't happen at ${width}px`);
    const r = evalJson(AXE);
    axeRows.push(`| ${width} | ${name} | ${r.passes} | ${r.violations.join(', ') || 'None'} | ${r.incomplete.join(', ') || 'None'} |`);
    if (width === 1280 && (r.labelWrapped || r.labelFor)) labelRows.push(`| ${name} | ${r.labelWrapped} | ${r.labelFor} | ${r.labelFail} |`);
    if (width === 390) run("const t = document.querySelector('#filters-toggle'); if (t && t.offsetParent && t.getAttribute('aria-expanded') === 'false') t.click()");
    if (name !== 'Component states page') {
      for (const t of evalJson(MEASURE)) {
        const ok = t.width >= 44 && t.height >= 44;
        sizeRows.push(`| ${width} | ${name} | ${t.name} | ${t.count} | ${t.width} x ${t.height} | ${t.gap} | ${ok ? 'Pass' : t.inline ? 'Exempt (inline link)' : '**Under 44**'} |`);
      }
    }
    for (const l of evalJson("() => JSON.stringify([...document.querySelectorAll('[aria-live], [role=alert], [role=status]')].map(e => ({ id: e.id || e.className, kind: e.getAttribute('role') === 'alert' ? 'role=\"alert\" (assertive)' : e.getAttribute('role') === 'status' ? 'role=\"status\"' : 'aria-live=\"' + e.getAttribute('aria-live') + '\"' })))")) {
      const page = name.startsWith('Component') ? 'states.html' : evalJson("() => JSON.stringify(location.pathname.split('/').pop() || 'index.html')");
      liveRows.set(`${page}#${l.id}`, `| \`${page}\` | \`${l.id}\` | ${l.kind} |`);
    }
  }
}

writeFileSync(new URL('axe-results.md', out), `## axe-core Results

Generated by [\`scripts/audit.mjs\`](scripts/audit.mjs) on ${today} with axe-core 4.10.2, running the WCAG 2.0 and 2.1 A and AA rules plus best practices. Every screen and error state was checked at 390 px (phone) and 1280 px (laptop). "Needs review" is what axe couldn't decide on its own, which I checked by hand (see the report).

| Width | Screen | Rules passed | Violations | Needs review |
| --- | --- | --- | --- | --- |
${axeRows.join('\n')}

### Form Labels

The prototype names most radio buttons and checkboxes with a wrapping \`<label>\` instead of \`<label for>\`. axe's \`label\` rule checks that every field has a name, and it accepts both. This table counts the fields it checked at 1280 px.

| Screen | Named by a wrapping label | Named by label for | Failed |
| --- | --- | --- | --- |
${labelRows.join('\n')}
`);

writeFileSync(new URL('target-size-audit.md', out), `## Target Size Audit

Generated by [\`scripts/audit.mjs\`](scripts/audit.mjs) on ${today}. Sizes are the smallest of each kind of target on that screen, in CSS pixels. Gap is the smallest distance from that kind of target to any other target. The bar is 44 x 44 (SC 2.5.5). Links inside a sentence are exempt under 2.5.5's inline exception. On a phone the Filters panel is opened first so its chips get measured too.

| Width | Screen | Target | Count | Smallest size | Smallest gap | Result |
| --- | --- | --- | --- | --- | --- | --- |
${sizeRows.join('\n')}
`);

writeFileSync(new URL('live-regions.md', out), `## Live Regions

Generated by [\`scripts/audit.mjs\`](scripts/audit.mjs) on ${today}. Every element that a screen reader announces when its text changes, found on any screen or state the audit visited.

| Page | Element | Type |
| --- | --- | --- |
${[...liveRows.values()].join('\n')}
`);
console.log(`Wrote axe-results.md (${axeRows.length} rows), target-size-audit.md (${sizeRows.length} rows), live-regions.md (${liveRows.size} rows)`);
