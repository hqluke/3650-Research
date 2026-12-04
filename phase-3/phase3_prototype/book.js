// Flow 1: find a tee time at either course, review and pay, confirmed.
// Tee times are generated in the browser from a seed, and the "server" is a setTimeout.

import {
  $, $$, COURSES, PRICES, DELAY, DAY, HOUR, NOW, TODAY, params, storage,
  fmt, fmtTime, fmtDay, fmtLongDay, isoDate, addMs, money, sunset, lastTeeTime, teeSheet,
  fakeServer, nextOutcome, policyRows, getAccount, getTrips, saveTrips, requireSignIn,
} from './core.js';

const TIMES_OF_DAY = { any: [0, 24], morning: [0, 11], midday: [11, 14], afternoon: [14, 24] };
const DAYS = Array.from({ length: 7 }, (_, i) => addMs(TODAY, i * DAY));

// Days counting today: 18 hole groups get 4, everyone else 3. The next day opens at 9:00 PM.
const windowDays = (holes, players) => (holes === 18 && players > 1 ? 4 : 3);
const opensAt = (day, holes, players) => addMs(day, -windowDays(holes, players) * DAY + 21 * HOUR);
const isOpen = (day, holes, players) => NOW >= opensAt(day, holes, players);
const holesFor = h => (h === 'any' ? [9, 18] : [+h]);
const dayOpen = (day, s) => holesFor(s.holes).some(h => isOpen(day, h, s.players));

// Tee times taken by someone else during this visit (the "Time gets taken" control).
const taken = new Set();

function search(s) {
  const [from, to] = TIMES_OF_DAY[s.tod];
  return COURSES.filter(c => s.courses.includes(c.id))
    .flatMap(c => teeSheet(c, s.day, taken))
    .map(t => ({ ...t, holes: t.holes.filter(h => holesFor(s.holes).includes(h) && isOpen(s.day, h, s.players)) }))
    .filter(t => t.holes.length && t.time > NOW && t.spots >= s.players
      && t.time.getUTCHours() >= from && t.time.getUTCHours() < to)
    .sort((a, b) => a.time - b.time || a.course.name.localeCompare(b.course.name));
}

const bookedTrip = teeId => getTrips().find(t => t.teeId === teeId && t.status === 'booked');

// ---------- State ----------

function readSearchFromUrl() {
  const pick = (key, allowed, fallback) => (allowed.includes(params.get(key)) ? params.get(key) : fallback);
  const s = {
    holes: pick('holes', ['any', '9', '18'], 'any'),
    players: +pick('players', ['1', '2', '3', '4'], '2'),
    tod: pick('tod', Object.keys(TIMES_OF_DAY), 'any'),
    courses: (params.get('courses') ?? 'dp,vv').split(',').filter(id => COURSES.some(c => c.id === id)),
  };
  if (!s.courses.length) s.courses = ['dp', 'vv'];
  const day = DAYS.find(d => isoDate(d) === params.get('date'));
  s.day = day && dayOpen(day, s) ? day : firstBookableDay(s);
  return s;
}

function firstBookableDay(s) {
  return DAYS.find(d => dayOpen(d, s) && (d > TODAY || NOW < lastTeeTime(d))) ?? TODAY;
}

const state = { search: readSearchFromUrl(), selected: null, bookingKey: null, paying: false };

function searchQuery() {
  const s = state.search;
  return new URLSearchParams({ date: isoDate(s.day), holes: s.holes, players: s.players, tod: s.tod, courses: s.courses.join(',') });
}

function writeSearchToUrl() {
  history.replaceState(history.state, '', `?${searchQuery()}${location.hash}`);
}

// ---------- Step 1: search ----------

const searchForm = $('#search-form');

function renderDates() {
  const s = state.search;
  const box = $('#date-options');
  if (!box.children.length) {
    box.innerHTML = DAYS.map(d => `<label class="chip date-chip">
      <input type="radio" name="date" value="${isoDate(d)}">
      <span><b>${isoDate(d) === isoDate(TODAY) ? 'Today' : fmt(d, { weekday: 'short' })}</b> <span class="nowrap">${fmt(d, { month: 'short', day: 'numeric' })}</span><small></small></span>
    </label>`).join('');
  }
  // Update the chips in place. Rebuilding them would throw away keyboard focus mid arrow-key.
  DAYS.forEach((d, i) => {
    const input = box.children[i].querySelector('input');
    const open = dayOpen(d, s);
    const opening = holesFor(s.holes).map(h => opensAt(d, h, s.players)).sort((a, b) => a - b)[0];
    input.disabled = !open;
    input.checked = isoDate(d) === isoDate(s.day);
    box.children[i].querySelector('small').textContent = open ? ''
      : `Opens ${isoDate(opening) === isoDate(TODAY) ? 'tonight' : fmt(opening, { weekday: 'short' })} 9 PM`;
  });
}

function syncSearchForm() {
  const s = state.search;
  for (const box of $$('input[name="courses"]', searchForm)) box.checked = s.courses.includes(box.value);
  for (const name of ['holes', 'players', 'tod']) {
    for (const r of $$(`input[name="${name}"]`, searchForm)) r.checked = r.value === String(s[name]);
  }
  renderDates();
  $('#filters-summary').textContent = [
    s.holes === 'any' ? '9 or 18 holes' : `${s.holes} holes`,
    `${s.players} ${s.players === 1 ? 'player' : 'players'}`,
    s.tod === 'any' ? 'any time' : s.tod,
    s.courses.length === 2 ? 'both courses' : COURSES.find(c => c.id === s.courses[0]).name,
  ].join(', ');
}

searchForm.addEventListener('change', e => {
  const s = state.search;
  const { name, value } = e.target;
  if (name === 'courses') {
    const picked = $$('input[name="courses"]:checked', searchForm).map(b => b.value);
    const error = $('#courses-error');
    for (const box of $$('input[name="courses"]', searchForm)) box.setAttribute('aria-invalid', String(!picked.length));
    if (!picked.length) {
      error.textContent = 'Pick at least one course to see tee times.';
      return;
    }
    error.textContent = '';
    s.courses = picked;
  } else if (name === 'date') {
    s.day = DAYS.find(d => isoDate(d) === value);
  } else {
    s[name] = name === 'players' ? +value : value;
    // A filter can close the picked day (9 holes on day 4), so move to the nearest open one.
    if (!dayOpen(s.day, s)) s.day = firstBookableDay(s);
  }
  syncSearchForm();
  runSearch();
});

$('#filters-toggle').addEventListener('click', e => {
  const btn = e.currentTarget;
  btn.setAttribute('aria-expanded', String(btn.getAttribute('aria-expanded') !== 'true'));
});

let searchId = 0;

async function runSearch() {
  writeSearchToUrl();
  const id = ++searchId;
  const list = $('#results-list');
  list.setAttribute('aria-busy', 'true');
  // The sunset note doesn't need the server, so it goes up right away, and the loading text fills the
  // same lines the results will, so the list doesn't jump down when they arrive.
  renderSunset(state.search.day);
  // Only show the skeleton if the answer takes longer than 100 ms, so fast loads don't flash.
  const skeletonTimer = setTimeout(() => {
    $('#empty-state').hidden = true;
    $('#results-summary').textContent = `Loading tee times for ${fmtLongDay(state.search.day)}...`;
    $('#results-by-course').textContent = `Checking ${COURSES.filter(c => state.search.courses.includes(c.id)).map(c => c.name).join(' and ')}.`;
    list.innerHTML = '<li class="tee-skeleton" aria-hidden="true"></li>'.repeat(4);
  }, 100);
  const announceTimer = setTimeout(() => { $('#results-status').textContent = 'Loading tee times...'; }, 1000);
  const s = { ...state.search };
  const results = await fakeServer(() => search(s));
  clearTimeout(skeletonTimer);
  clearTimeout(announceTimer);
  if (id !== searchId) return; // a newer search started, so this answer is stale
  list.removeAttribute('aria-busy');
  renderResults(s, results);
}

function renderSunset(day) {
  $('#sunset-note').textContent = `Tee times end at ${fmtTime(lastTeeTime(day))}, 100 minutes before sunset (${fmtTime(sunset(day))}), so every group can finish before dark.`;
}

function renderResults(s, results) {
  renderSunset(s.day);
  $('#results-list').innerHTML = results.map(teeCard).join('');
  $('#empty-state').hidden = results.length > 0;

  const headline = results.length ? `${results.length} tee ${results.length === 1 ? 'time' : 'times'} on ${fmtLongDay(s.day)}` : '';
  const byCourse = results.length ? COURSES.filter(c => s.courses.includes(c.id)).map(c => {
    const times = results.filter(t => t.course === c);
    return times.length ? `${c.name}: ${times.length}, earliest ${fmtTime(times[0].time)}.` : `${c.name}: none.`;
  }).join(' ') : '';
  $('#results-summary').textContent = headline;
  $('#results-by-course').textContent = byCourse;
  if (!results.length) renderEmpty(s);
  $('#results-status').textContent = results.length ? `${headline}. ${byCourse}` : `No tee times. ${$('#empty-title').textContent}`;
}

function teeCard(t) {
  const holes = t.holes.length === 2 ? '9 or 18 holes' : `${t.holes[0]} holes`;
  const price = PRICES[Math.min(...t.holes)].green;
  return `<li><button type="button" class="tee-card" data-id="${t.id}">
    <span class="tee-time">${fmtTime(t.time)}</span>
    <span class="tee-course">${t.course.name}<span class="visually-hidden">,</span></span>
    <span class="tee-meta"><span>${t.start}<span class="visually-hidden">,</span></span>
      <span class="holes-badge holes-${t.holes.length === 2 ? 'both' : t.holes[0]}">${holes}</span><span class="visually-hidden">,</span>
      <span>${t.spots} of 4 spots open</span></span>
    <span class="tee-price">${t.holes.length === 2 ? 'from ' : ''}${money(price)}<small> per player</small></span>
  </button></li>`;
}

// Say why the list is empty and offer the closest searches that do have times.
function renderEmpty(s) {
  const title = $('#empty-title'), body = $('#empty-body');
  const where = s.courses.length === 2 ? 'either course' : COURSES.find(c => c.id === s.courses[0]).name;
  const anything = search({ ...s, holes: 'any', players: 1, tod: 'any' });

  if (isoDate(s.day) === isoDate(TODAY) && NOW >= lastTeeTime(TODAY)) {
    title.textContent = "Today's tee times are over";
    body.textContent = `The last tee time today was ${fmtTime(lastTeeTime(TODAY))}. The list ends 100 minutes before sunset so every group can finish before dark.`;
  } else if (!anything.length) {
    title.textContent = `${fmtDay(s.day)} is booked up at ${where}`;
    body.textContent = 'Every tee time that day is taken. If someone cancels, it will show up here.';
  } else {
    title.textContent = 'No tee times match those filters';
    body.textContent = `There are ${anything.length} open times at ${where} on ${fmtDay(s.day)}, just not with every filter you picked. These are the ones that do:`;
  }

  const tries = [];
  if (s.tod !== 'any') tries.push([{ tod: 'any' }, 'any time of day']);
  for (let p = s.players - 1; p >= 1; p--) tries.push([{ players: p }, `${p} ${p === 1 ? 'player' : 'players'}`]);
  if (s.holes !== 'any') tries.push([{ holes: 'any' }, '9 or 18 holes']);
  if (s.courses.length < 2) tries.push([{ courses: ['dp', 'vv'] }, 'both courses']);
  // When two filters block at once, no single change helps, so offer loosening both (keeping the group size).
  if (s.tod !== 'any' || s.holes !== 'any') tries.push([{ tod: 'any', holes: 'any' }, 'any time and 9 or 18 holes']);
  const next = DAYS.find(d => d > s.day && dayOpen(d, s));
  if (next) tries.push([{ day: next }, fmtDay(next)]);

  const seen = new Set();
  const actions = tries.map(([change, label]) => ({ change, label, count: search({ ...s, ...change }).length }))
    .filter(a => {
      const key = Object.keys(a.change).join();
      return a.count && !seen.has(key) && seen.add(key);
    })
    .slice(0, 3);
  $('#empty-actions').innerHTML = actions.map((a, i) =>
    `<button type="button" class="btn btn-secondary" data-try="${i}">Show ${a.count} ${a.count === 1 ? 'time' : 'times'} for ${a.label}</button>`).join('');
  $('#empty-actions').onclick = e => {
    const btn = e.target.closest('[data-try]');
    if (!btn) return;
    Object.assign(state.search, actions[+btn.dataset.try].change);
    syncSearchForm();
    runSearch();
  };
}

$('#results-list').addEventListener('click', e => {
  const card = e.target.closest('.tee-card');
  if (card) pickTeeTime(card.dataset.id);
});

function pickTeeTime(id) {
  const t = search(state.search).find(x => x.id === id);
  if (!t) return false;
  if (!getAccount()) {
    // Hold the time while they sign in, then come straight back to Review and pay.
    storage.set('hold', `${t.course.name}, ${fmtDay(t.time)} at ${fmtTime(t.time)}`);
    const q = searchQuery();
    q.set('tee', id);
    requireSignIn(`./?${q}`);
    return true;
  }
  state.selected = t;
  state.bookingKey = crypto.randomUUID();
  renderReview();
  go('review');
  return true;
}

// ---------- Step 2: review and pay ----------

const bookingForm = $('#booking-form');

function renderReview() {
  const t = state.selected, s = state.search;
  const other = COURSES.find(c => c !== t.course);

  $('#review-details').innerHTML = `
    <div><dt>Course</dt><dd>${t.course.name}, ${t.course.town}</dd></div>
    <div><dt>Date</dt><dd>${fmtLongDay(t.time)}</dd></div>
    <div><dt>Tee time</dt><dd>${fmtTime(t.time)}, ${t.start}</dd></div>`;

  for (const r of $$('input[name="holes"]', bookingForm)) {
    r.disabled = !t.holes.includes(+r.value);
    r.checked = t.holes.length === 1 ? +r.value === t.holes[0] : s.holes === r.value;
  }
  $('#holes-note').textContent = t.holes.length === 1
    ? `${t.start} times are ${t.holes[0]} holes only.`
    : 'This time can be played as 9 or 18 holes.';

  for (const r of $$('input[name="players"]', bookingForm)) {
    r.disabled = +r.value > t.spots;
    r.checked = +r.value === Math.min(s.players, t.spots);
  }
  $('#players-note').textContent = t.spots < 4 ? `Only ${t.spots} of 4 spots are open at this time.` : 'All 4 spots are open.';

  // Signed in, so the name and email come from the account. They can still be changed.
  const account = getAccount();
  if (account && !bookingForm.name.value) bookingForm.name.value = account.name;
  if (account && !bookingForm.email.value) bookingForm.email.value = account.email;
  $('#pass-field').hidden = !account?.seasonPass;
  bookingForm.pass.checked = false;

  $('#policy-heading').textContent = `${t.course.name}'s cancellation policy`;
  $('#policy-rows').innerHTML = policyRows(t.course, t.time);
  const toggle = $('#other-policy-toggle');
  toggle.textContent = `Compare with ${other.name}'s policy`;
  toggle.setAttribute('aria-expanded', 'false');
  $('#other-policy').hidden = true;
  $('#other-policy').innerHTML = `<p class="hint">${other.name}'s last tier is different. For this same tee time it would be:</p>
    <table><thead><tr><th scope="col">If you cancel</th><th scope="col">You get</th></tr></thead><tbody>${policyRows(other, t.time)}</tbody></table>`;

  clearErrors();
  $('#pay-alert').hidden = true;
  const booked = bookedTrip(t.id);
  $('#already-booked').hidden = !booked;
  if (booked) $('#already-booked').innerHTML = `You already booked this tee time. Confirmation ${booked.confirmation}. The Pay button is off so you don't book it twice. <a href="my-tee-times.html">See my tee times</a>`;
  setPaying(false);
  updateTotal();
}

function formValues() {
  const data = new FormData(bookingForm);
  return {
    holes: +data.get('holes') || null,
    players: +data.get('players'),
    cart: data.get('cart'),
    name: data.get('name').trim(),
    email: data.get('email').trim(),
    phone: data.get('phone').trim(),
    pass: data.get('pass') === 'yes' && Boolean(getAccount()?.seasonPass),
  };
}

function updateTotal() {
  const v = formValues(), t = state.selected;
  const price = PRICES[v.holes ?? Math.min(...t.holes)];
  const each = price.green + (v.cart === 'yes' ? price.cart : 0);
  const total = v.players * each - (v.pass ? price.green : 0);
  $('#total').textContent = money(total);
  const perPlayer = v.cart === 'yes' ? `${money(each)} each: ${money(price.green)} green fee and ${money(price.cart)} cart` : `${money(each)} green fee each`;
  $('#total-detail').textContent = `${v.players} ${v.players === 1 ? 'player' : 'players'} at ${perPlayer}${v.pass ? `, minus your ${money(price.green)} green fee with your season pass` : ''}.`;
  const booked = bookedTrip(t.id);
  $('#pay-label').textContent = booked ? 'Already booked'
    : taken.has(t.id) ? 'This time is no longer open'
      : total === 0 ? `Book ${fmtDay(t.time)} at ${fmtTime(t.time)}`
        : `Pay ${money(total)} for ${fmtDay(t.time)} at ${fmtTime(t.time)}`;
  $('#pay-button').disabled = Boolean(booked) || taken.has(t.id);
  return total;
}

bookingForm.addEventListener('change', e => {
  updateTotal();
  // Once a field has shown an error, re-check it as soon as it changes so the message clears.
  if (e.target.getAttribute('aria-invalid') === 'true' || e.target.type === 'radio') validate([e.target.name]);
});
bookingForm.addEventListener('input', e => {
  if (e.target.getAttribute('aria-invalid') === 'true') validate([e.target.name]);
});

const RULES = {
  holes: v => (v.holes ? '' : 'Choose 9 or 18 holes.'),
  cart: v => (v.cart ? '' : 'Pick a cart or walking. The course needs to know before you check in.'),
  name: v => (v.name ? '' : 'Enter the name the tee time is under.'),
  email: v => (!v.email ? 'Enter an email so we can send your confirmation.'
    : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email) ? '' : 'That does not look like an email address. Use the format name@example.com.'),
  phone: v => (!v.phone || v.phone.replace(/\D/g, '').length === 10 ? '' : 'Enter a 10 digit phone number, or leave it blank.'),
};

function validate(names = Object.keys(RULES)) {
  const v = formValues();
  const errors = [];
  for (const name of names.filter(n => RULES[n])) {
    const message = RULES[name](v);
    $(`#${name}-error`).textContent = message;
    // Radio buttons don't support aria-invalid in ARIA 1.2, so a radio group marks its fieldset (role="radiogroup") instead.
    const inputs = $$(`[name="${name}"]`, bookingForm);
    const marked = inputs[0].type === 'radio' ? [inputs[0].closest('fieldset')] : inputs;
    for (const el of marked) el.setAttribute('aria-invalid', String(Boolean(message)));
    if (message) errors.push({ name, message });
  }
  return errors;
}

function clearErrors() {
  for (const p of $$('.field-error', bookingForm)) p.textContent = '';
  for (const input of $$('[aria-invalid]', bookingForm)) input.removeAttribute('aria-invalid');
  $('#error-summary').hidden = true;
}

function showErrorSummary(errors) {
  const box = $('#error-summary');
  $('ul', box).innerHTML = errors.map(e => `<li><a href="#${e.name}" data-field="${e.name}">${e.message}</a></li>`).join('');
  box.hidden = false;
  box.focus();
}

$('#error-summary').addEventListener('click', e => {
  const link = e.target.closest('[data-field]');
  if (!link) return;
  e.preventDefault();
  $(`[name="${link.dataset.field}"]:not(:disabled)`, bookingForm).focus();
});

function setPaying(on) {
  state.paying = on;
  const btn = $('#pay-button');
  btn.classList.toggle('is-loading', on);
  // aria-disabled instead of disabled so focus stays on the button while it works.
  btn.setAttribute('aria-disabled', String(on));
  $('#back-button').disabled = on;
  bookingForm.setAttribute('aria-busy', String(on));
  if (on) $('#pay-label').textContent = 'Processing payment...';
}

bookingForm.addEventListener('submit', async e => {
  e.preventDefault();
  if (state.paying) return; // second click while the first payment is still out
  const t = state.selected;
  const errors = validate();
  if (errors.length) return showErrorSummary(errors);
  $('#error-summary').hidden = true;
  $('#pay-alert').hidden = true;

  if (bookedTrip(t.id)) return go('done');

  const v = formValues(), total = updateTotal(), key = state.bookingKey;
  setPaying(true);
  $('#pay-status').textContent = 'Processing your payment. This can take a few seconds.';
  const outcome = nextOutcome();

  // A real server would refuse a second payment with the same key. sessionStorage stands in for that here.
  const result = await fakeServer(() => outcome, DELAY * 2);
  setPaying(false);
  $('#pay-status').textContent = '';

  if (result === 'taken') {
    taken.add(t.id);
    $('#pay-alert').innerHTML = `<p><strong>Someone else booked ${fmtTime(t.time)} at ${t.course.name} while you were on this page.</strong> You weren't charged.</p>
      <button type="button" class="btn btn-secondary" data-action="back">Pick another time</button>`;
    $('#pay-alert').hidden = false;
    updateTotal();
    return;
  }
  if (result === 'network') {
    $('#pay-alert').innerHTML = `<p><strong>We couldn't reach ${t.course.name}'s booking system.</strong> You weren't charged, and everything you entered is still here. Try again in a moment.</p>`;
    $('#pay-alert').hidden = false;
    $('#pay-label').textContent = `Try paying ${money(total)} again`;
    return;
  }

  const confirmation = `${t.course.id.toUpperCase()}-${Math.floor(10000 + Math.random() * 90000)}`;
  const trip = {
    id: confirmation, teeId: t.id, key, course: t.course, time: t.time, start: t.start,
    players: v.players, holes: v.holes, cart: v.cart, pass: v.pass, total, confirmation, email: v.email, status: 'booked',
  };
  saveTrips([...getTrips(), trip]);
  renderDone(trip);
  go('done');
});

$('#pay-alert').addEventListener('click', e => {
  if (e.target.closest('[data-action="back"]')) backToSearch();
});
$('#back-button').addEventListener('click', backToSearch);

function backToSearch() {
  go('search');
  runSearch();
}

$('#other-policy-toggle').addEventListener('click', e => {
  const btn = e.currentTarget;
  const open = btn.getAttribute('aria-expanded') !== 'true';
  btn.setAttribute('aria-expanded', String(open));
  $('#other-policy').hidden = !open;
});

// ---------- Step 3: confirmation ----------

function renderDone(b) {
  $('#done-lede').textContent = `Confirmation ${b.confirmation}. We sent the details to ${b.email}.`;
  $('#done-details').innerHTML = `
    <div><dt>Course</dt><dd>${b.course.name}, ${b.course.town}</dd></div>
    <div><dt>When</dt><dd>${fmtLongDay(b.time)} at ${fmtTime(b.time)}, ${b.start}</dd></div>
    <div><dt>Group</dt><dd>${b.players} ${b.players === 1 ? 'player' : 'players'}, ${b.holes} holes, ${b.cart === 'yes' ? 'with a cart' : 'walking'}</dd></div>
    <div><dt>Paid</dt><dd>${money(b.total)}${b.pass ? ', season pass used' : ''}</dd></div>`;
  $('#done-policy-rows').innerHTML = policyRows(b.course, b.time);
}

$('#again-button').addEventListener('click', () => {
  state.selected = null;
  backToSearch();
});

// ---------- Steps and history ----------

const STEP_TITLES = { search: 'Find a Tee Time', review: 'Review and Pay', done: 'Booking Confirmed' };

function go(step, { push = true } = {}) {
  for (const name of Object.keys(STEP_TITLES)) $(`#step-${name}`).hidden = name !== step;
  for (const li of $$('.steps li')) {
    if (li.dataset.step === step) li.setAttribute('aria-current', 'step');
    else li.removeAttribute('aria-current');
  }
  document.title = `${STEP_TITLES[step]} - Davis County Golf (Prototype)`;
  if (push) history.pushState({ step, selected: state.selected?.id }, '', `${location.search}${step === 'search' ? '' : `#${step}`}`);
  $(`#step-${step} h1`).focus();
}

window.addEventListener('popstate', e => {
  let step = e.state?.step ?? 'search';
  if (step !== 'search' && !state.selected) step = 'search';
  if (step === 'review') renderReview();
  if (step === 'done') {
    const b = bookedTrip(state.selected.id);
    if (b) renderDone(b); else step = 'review';
  }
  go(step, { push: false });
  if (step === 'search') runSearch();
});

// ---------- Start ----------

syncSearchForm();
// Coming back from Sign in with a held tee time (?tee=...) goes straight to Review and pay.
const heldTee = params.get('tee');
history.replaceState({ step: 'search' }, '', `?${searchQuery()}`);
if (!(heldTee && getAccount() && pickTeeTime(heldTee))) runSearch();
