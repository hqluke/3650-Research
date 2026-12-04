// Shared code for every page of the Davis County Golf prototype: courses and prices,
// the Mountain Time clock, the fake tee sheet and server, the signed-in account,
// the golfer's tee times, the site header, and the prototype controls.
// Nothing leaves the browser. State lives in sessionStorage, so each tab is its own test.

export const COURSES = [
  {
    id: 'dp', name: 'Davis Park', town: 'Fruit Heights',
    policy: [
      { hours: 12, kind: 'refund', share: 1, outcome: 'Full refund' },
      { hours: 1, kind: 'raincheck', share: 1, outcome: 'No refund, but a rain check for the full amount' },
      { hours: 0, kind: 'raincheck', share: 0.5, outcome: 'No refund, and a rain check for 50%' },
    ],
  },
  {
    id: 'vv', name: 'Valley View', town: 'Layton',
    policy: [
      { hours: 12, kind: 'refund', share: 1, outcome: 'Full refund' },
      { hours: 2, kind: 'raincheck', share: 1, outcome: 'No refund, but a rain check for the full amount' },
      { hours: 0, kind: 'none', share: 0, outcome: 'Nothing back, and the same for a no-show' },
    ],
  },
];
export const courseById = id => COURSES.find(c => c.id === id);
export const PRICES = { 9: { green: 18, cart: 10 }, 18: { green: 34, cart: 18 } };
// Every fake server call takes 800 ms, long enough to see each loading state.
export const DELAY = 800;
export const MIN = 60_000, HOUR = 60 * MIN, DAY = 24 * HOUR;

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

// ---------- Storage ----------

export const storage = {
  get(key, fallback = null) { try { return JSON.parse(sessionStorage.getItem(key)) ?? fallback; } catch { return fallback; } },
  set(key, value) { try { sessionStorage.setItem(key, JSON.stringify(value)); } catch { /* private mode */ } },
};

// ---------- Time ----------
// Every time is a Date whose UTC fields hold Mountain Time wall clock values,
// so the math and formatting don't depend on the visitor's own time zone.

export function toWall(instant) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Denver', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(instant).map(x => [x.type, x.value]));
  return new Date(`${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}:00Z`);
}

export const fmt = (d, opts) => d.toLocaleString('en-US', { timeZone: 'UTC', ...opts });
export const fmtTime = d => fmt(d, { hour: 'numeric', minute: '2-digit' });
export const fmtDay = d => fmt(d, { weekday: 'short', month: 'short', day: 'numeric' });
export const fmtLongDay = d => fmt(d, { weekday: 'long', month: 'long', day: 'numeric' });
export const fmtWhen = d => `${fmt(d, { weekday: 'short' })} ${fmtTime(d)}`;
export const isoDate = d => d.toISOString().slice(0, 10);
export const startOfDay = d => new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
export const addMs = (d, ms) => new Date(d.getTime() + ms);
export const money = n => `$${n.toFixed(2)}`;

export const params = new URLSearchParams(location.search);

// ?reset clears every booking, cancellation, and sign-out in this tab. The test link ends with it,
// so opening the link starts each participant and each task from the same place.
if (params.has('reset')) {
  try { sessionStorage.clear(); } catch { /* private mode */ }
  params.delete('reset');
  history.replaceState(history.state, '', `${location.pathname}${params.size ? `?${params}` : ''}${location.hash}`);
}

// Enter on a radio button or checkbox submits its form by default, so a golfer who pressed Enter to pick
// 1 player paid for the 2 already picked. Here Enter picks the choice instead, like Space does.
document.addEventListener('keydown', e => {
  if (e.key !== 'Enter' || !e.target.matches?.('form input[type=radio], form input[type=checkbox]')) return;
  e.preventDefault();
  if (e.target.type === 'checkbox' || !e.target.checked) e.target.click();
});

// ?now=2026-12-03T09:30 pins the clock so test sessions and screenshots are repeatable.
// The pin is kept for the rest of the tab, so links between pages don't need to carry it.
const NOW_RE = /^\d{4}-\d\d-\d\dT\d\d:\d\d$/;
if (NOW_RE.test(params.get('now') ?? '')) storage.set('now', params.get('now'));
const pinned = storage.get('now');
export const NOW = NOW_RE.test(pinned ?? '') ? new Date(`${pinned}:00Z`) : toWall(new Date());
export const TODAY = startOfDay(NOW);
const loadedAt = Date.now();
// The clock keeps running while a page is open, even when pinned. Cancel deadlines use this.
export const nowLive = () => addMs(NOW, Date.now() - loadedAt);

export function relativeDay(d) {
  const diff = Math.round((startOfDay(d) - TODAY) / DAY);
  if (diff === 0) return 'today';
  if (diff === 1) return 'tomorrow';
  return fmtDay(d);
}
export const tripWhen = d => `${relativeDay(d)} at ${fmtTime(d)}`;
// A deadline: "10:00 AM today" when it's today, otherwise "Fri 10:20 PM".
export const fmtDeadline = d => (relativeDay(d) === 'today' ? `${fmtTime(d)} today` : fmtWhen(d));

// NOAA's low accuracy solar equations for Layton, good to about a minute.
export function sunset(day) {
  const g = 2 * Math.PI / 365 * ((day - Date.UTC(day.getUTCFullYear(), 0, 1)) / DAY);
  const eqTime = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g)
    - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  const decl = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g)
    + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  const rad = Math.PI / 180, lat = 41.06 * rad, lng = -111.97;
  const ha = Math.acos(Math.cos(90.833 * rad) / (Math.cos(lat) * Math.cos(decl)) - Math.tan(lat) * Math.tan(decl)) / rad;
  return toWall(addMs(day, (720 - 4 * (lng - ha) - eqTime) * MIN));
}

// The list ends 100 minutes before sunset so groups finish before dark.
export function lastTeeTime(day) {
  const cutoff = addMs(sunset(day), -100 * MIN);
  return addMs(cutoff, -(cutoff.getUTCMinutes() % 10) * MIN);
}

// ---------- Fake tee sheet and server ----------

function seeded(str) {
  let h = 2166136261;
  for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 2 ** 32;
  };
}

export function teeSheet(course, day, taken) {
  const rand = seeded(course.id + isoDate(day));
  const times = [];
  for (let t = addMs(day, 8 * HOUR); t <= lastTeeTime(day); t = addMs(t, 10 * MIN)) {
    for (const start of ['Front #1', 'Back #10']) {
      const roll = rand();
      const spots = roll < 0.4 ? 0 : Math.ceil((roll - 0.4) / 0.15);
      const id = `${course.id}-${t.toISOString()}-${start}`;
      if (spots && !taken.has(id)) times.push({ id, course, start, time: t, spots, holes: start === 'Back #10' ? [9] : [9, 18] });
    }
  }
  return times;
}

// The hidden prototype controls (?controls) make the next request fail so the error states can be audited.
export const controls = { outcome: 'ok' };
export const fakeServer = (fn, ms = DELAY) => new Promise(resolve => setTimeout(() => resolve(fn()), ms));

// Takes the outcome picked in the controls for the next request, then sets it back to "ok".
export function nextOutcome() {
  const outcome = controls.outcome;
  controls.outcome = 'ok';
  const ok = $('input[name="outcome"][value="ok"]');
  if (ok) ok.checked = true;
  return outcome;
}

// ---------- Cancellation policy ----------

// The tier that applies when cancelling at `now`: the first one whose deadline hasn't passed.
export function tierAt(course, teeTime, now) {
  const i = course.policy.findIndex(t => now <= addMs(teeTime, -t.hours * HOUR));
  return i === -1 ? course.policy.length - 1 : i;
}

export function payback(course, tierIndex, total) {
  const tier = course.policy[tierIndex];
  return { kind: tier.kind, amount: total * tier.share };
}

// "a full refund of $104.00", "a rain check for $9.00", "nothing back"
export function describePayback({ kind, amount }) {
  if (kind !== 'none' && amount === 0) return 'nothing to refund, since your season pass covered it';
  if (kind === 'refund') return `a full refund of ${money(amount)}`;
  if (kind === 'raincheck') return `a rain check for ${money(amount)}`;
  return 'nothing back';
}

export function policyRows(course, time, currentTier = -1) {
  return course.policy.map((tier, i) => {
    const deadline = addMs(time, -tier.hours * HOUR);
    const prev = i && addMs(time, -course.policy[i - 1].hours * HOUR);
    const when = i === 0 ? `Before ${fmtWhen(deadline)} (12+ hours out)`
      : tier.hours ? `${fmtWhen(prev)} to ${fmtWhen(deadline)}`
        : `After ${fmtWhen(prev)}`;
    const now = i === currentTier;
    return `<tr${now ? ' class="is-now"' : ''}><td>${when}${now ? ' <strong>(now)</strong>' : ''}</td><td>${tier.outcome}</td></tr>`;
  }).join('');
}

// ---------- Account and tee times ----------

export const DEFAULT_ACCOUNT = { name: 'Test Golfer', email: 'test.golfer@example.com', seasonPass: true };
export const getAccount = () => storage.get('account', storage.get('signedOut') ? null : DEFAULT_ACCOUNT);
export function setAccount(account) {
  storage.set('account', account);
  storage.set('signedOut', !account);
}

// Sends someone to sign in, then back to `next` (a path on this site) once they have.
export function requireSignIn(next = location.pathname.split('/').pop() + location.search + location.hash) {
  location.assign(`sign-in.html?next=${encodeURIComponent(next)}`);
}

// Two upcoming tee times and two past ones, placed around the clock so the cancel rules
// land the same way for every test: Davis Park is 90 minutes out (rain check), Valley View
// is two days out (full refund).
function seedTrips() {
  const at = (days, h, m) => addMs(TODAY, days * DAY + h * HOUR + m * MIN);
  const roundUp = d => addMs(d, (10 - (d.getUTCMinutes() % 10)) % 10 * MIN);
  const trip = (course, time, start, players, holes, cart, confirmation) => ({
    id: confirmation, teeId: `${course}-${time.toISOString()}-${start}`, course, time: time.toISOString(), start,
    players, holes, cart, total: players * (PRICES[holes].green + (cart === 'yes' ? PRICES[holes].cart : 0)),
    confirmation, email: DEFAULT_ACCOUNT.email, status: 'booked',
  });
  return [
    trip('dp', roundUp(addMs(NOW, 90 * MIN)), 'Back #10', 1, 9, 'no', 'DP-30577'),
    trip('vv', at(2, 10, 20), 'Front #1', 2, 18, 'yes', 'VV-48213'),
    trip('dp', at(-6, 9, 40), 'Front #1', 4, 18, 'yes', 'DP-29114'),
    trip('vv', at(-13, 8, 10), 'Front #1', 2, 18, 'no', 'VV-47360'),
  ];
}

export function getTrips() {
  let trips = storage.get('trips');
  if (!trips) storage.set('trips', trips = seedTrips());
  return trips.map(t => ({ ...t, time: new Date(t.time), course: courseById(t.course) }));
}

export function saveTrips(trips) {
  storage.set('trips', trips.map(t => ({ ...t, time: t.time.toISOString(), course: t.course.id })));
}

// ---------- Header and prototype controls ----------

function initHeader() {
  const toggle = $('.menu-toggle');
  toggle?.addEventListener('click', () => {
    toggle.setAttribute('aria-expanded', String(toggle.getAttribute('aria-expanded') !== 'true'));
  });

  const slot = $('#account-slot');
  const account = getAccount();
  if (!slot || !account) return;
  slot.innerHTML = `<span class="account-name">${account.name || account.email}</span>
    <button type="button" class="link-button" id="sign-out">Sign out</button>`;
  $('#sign-out').addEventListener('click', () => {
    setAccount(null);
    location.reload();
  });
}

// Only shown with ?controls in the URL, so participants never see them.
function initProtoControls() {
  const box = $('.proto-controls');
  if (params.has('controls')) storage.set('controls', true);
  if (!box || !storage.get('controls')) return;
  box.hidden = false;
  box.addEventListener('change', e => { if (e.target.name in controls) controls[e.target.name] = e.target.value; });
  $('#proto-clock').textContent = storage.get('now') ? `The clock is pinned to ${fmtLongDay(NOW)} at ${fmtTime(NOW)}.` : 'The clock is live.';
}

initHeader();
initProtoControls();
