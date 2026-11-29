// Flow 2: My tee times, cancel one, and know what you get back.

import {
  $, HOUR, MIN, COURSES, fmtTime, fmtDeadline, fmtLongDay, addMs, money, nowLive, tripWhen,
  fakeServer, nextOutcome, tierAt, payback, describePayback, policyRows,
  getAccount, getTrips, saveTrips, requireSignIn,
} from './core.js';

if (!getAccount()) requireSignIn();

const state = { trip: null, tier: 0, cancelNow: null, cancelling: false };

const tripTitle = t => `${t.course.name}, ${tripWhen(t.time)}`;
const tripBooking = t => `${t.players} ${t.players === 1 ? 'player' : 'players'}, ${t.holes} holes, ${t.cart === 'yes' ? 'cart' : 'walking'}`;
const deadline = (t, i) => addMs(t.time, -t.course.policy[i].hours * HOUR);

// "If you cancel now" for a tee time at `now`, and when that changes next.
function cancelTerms(t, now) {
  const tier = tierAt(t.course, t.time, now);
  const get = payback(t.course, tier, t.total);
  const last = tier === t.course.policy.length - 1;
  const next = last ? null : { at: deadline(t, tier), get: payback(t.course, tier + 1, t.total) };
  return { tier, get, next };
}

function untilText(t, now) {
  const mins = Math.max(0, Math.round((t.time - now) / MIN));
  if (mins >= 48 * 60) return '';
  const h = Math.floor(mins / 60), m = mins % 60;
  const parts = [h && `${h} ${h === 1 ? 'hour' : 'hours'}`, m && `${m} ${m === 1 ? 'minute' : 'minutes'}`].filter(Boolean);
  return ` (in ${parts.join(' ') || 'less than a minute'})`;
}

// ---------- List ----------

function renderList() {
  const now = nowLive();
  const trips = getTrips();
  const upcoming = trips.filter(t => t.status === 'booked' && t.time > now).sort((a, b) => a.time - b.time);
  const past = trips.filter(t => !upcoming.includes(t)).sort((a, b) => b.time - a.time);

  $('#upcoming-list').innerHTML = upcoming.map(t => {
    const { get, next } = cancelTerms(t, now);
    const change = next ? ` At ${fmtDeadline(next.at)} that changes to ${describePayback(next.get)}.` : '';
    return `<li class="trip">
      <div>
        <h3>${tripTitle(t)}</h3>
        <p class="hint">${tripBooking(t)}. Paid ${money(t.total)}. Confirmation ${t.confirmation}.</p>
        <p><strong>If you cancel now:</strong> ${describePayback(get)}.${change}</p>
      </div>
      <button type="button" class="btn btn-secondary" data-cancel="${t.id}">Cancel<span class="visually-hidden"> ${tripTitle(t)}</span></button>
    </li>`;
  }).join('');
  $('#upcoming-empty').hidden = upcoming.length > 0;

  $('#past-toggle').textContent = `Past and cancelled tee times (${past.length})`;
  $('#past-list').innerHTML = past.map(t => `<li class="trip trip-past">
      <div>
        <h3>${t.course.name}, ${fmtLongDay(t.time)} at ${fmtTime(t.time)}</h3>
        <p class="hint">${tripBooking(t)}. Paid ${money(t.total)}. Confirmation ${t.confirmation}.</p>
        <p>${t.status === 'cancelled' ? `Cancelled. You got ${describePayback(t.payback)}.` : 'Played.'}</p>
      </div>
    </li>`).join('');
}

$('#upcoming-list').addEventListener('click', e => {
  const btn = e.target.closest('[data-cancel]');
  if (btn) openCancel(btn.dataset.cancel);
});

$('#past-toggle').addEventListener('click', e => {
  const btn = e.currentTarget;
  const open = btn.getAttribute('aria-expanded') !== 'true';
  btn.setAttribute('aria-expanded', String(open));
  $('#past-list').hidden = !open;
});

// ---------- Cancel ----------

function openCancel(id, { push = true } = {}) {
  const trip = getTrips().find(t => t.id === id && t.status === 'booked' && t.time > nowLive());
  if (!trip) return false;
  state.trip = trip;
  state.cancelNow = null;
  $('#cancel-alert').hidden = true;
  renderCancel();
  go('cancel', { push });
  return true;
}

function renderCancel() {
  const t = state.trip;
  const now = state.cancelNow ?? nowLive();
  const { tier, get, next } = cancelTerms(t, now);
  state.tier = tier;

  $('#cancel-details').innerHTML = `
    <div><dt>Course</dt><dd>${t.course.name}, ${t.course.town}</dd></div>
    <div><dt>When</dt><dd>${fmtLongDay(t.time)} at ${fmtTime(t.time)}${untilText(t, now)}</dd></div>
    <div><dt>Booking</dt><dd>${tripBooking(t)}</dd></div>
    <div><dt>Paid</dt><dd>${money(t.total)}</dd></div>`;

  $('#payback-heading').textContent = `If you cancel now, you get ${describePayback(get)}`;
  const before = tier ? `You could have gotten ${describePayback(payback(t.course, tier - 1, t.total))} until ${fmtDeadline(deadline(t, tier - 1))}. ` : '';
  const after = next ? `At ${fmtDeadline(next.at)} this changes to ${describePayback(next.get)}.` : '';
  $('#payback-next').textContent = before + after;
  $('#payback-next').hidden = !(before + after);
  $('.payback').dataset.kind = get.kind;

  $('#cancel-policy-heading').textContent = `${t.course.name}'s cancellation policy for this tee time`;
  $('#cancel-policy-rows').innerHTML = policyRows(t.course, t.time, tier);
  $('#other-course-note').textContent = `${COURSES.find(c => c !== t.course).name}'s rules are different.`;
  setCancelLabel(get);
}

function setCancelLabel(get) {
  $('#cancel-label').textContent = get.kind === 'refund' ? `Cancel and get a refund of ${money(get.amount)}`
    : get.kind === 'raincheck' ? `Cancel and get a rain check for ${money(get.amount)}`
      : 'Cancel with nothing back';
}

function setCancelling(on) {
  state.cancelling = on;
  const btn = $('#cancel-button');
  btn.classList.toggle('is-loading', on);
  // aria-disabled instead of disabled so focus stays on the button while it works.
  btn.setAttribute('aria-disabled', String(on));
  $('#keep-button').disabled = on;
  $('#view-cancel').setAttribute('aria-busy', String(on));
  if (on) $('#cancel-label').textContent = 'Cancelling...';
}

function showAmountChanged(passed) {
  renderCancel();
  const t = state.trip;
  $('#cancel-alert').innerHTML = `<p><strong>What you get back changed while this page was open.</strong> The deadline at ${fmtDeadline(passed)} passed, so if you cancel now you get ${describePayback(payback(t.course, state.tier, t.total))}. Your tee time is still booked.</p>`;
  $('#cancel-alert').hidden = false;
}

$('#cancel-button').addEventListener('click', async () => {
  if (state.cancelling) return; // second click while the first one is still out
  const t = state.trip;
  $('#cancel-alert').hidden = true;

  // The real clock moved past a deadline since the page was drawn, so ask again with the new amount.
  const shown = state.tier;
  if (!state.cancelNow && tierAt(t.course, t.time, nowLive()) !== shown) return showAmountChanged(deadline(t, shown));

  setCancelling(true);
  $('#cancel-status').textContent = 'Cancelling your tee time.';
  const outcome = nextOutcome();
  const result = await fakeServer(() => outcome);
  setCancelling(false);
  $('#cancel-status').textContent = '';

  if (result === 'changed' && shown < t.course.policy.length - 1) {
    // Prototype control: act as if the clock crossed the current tier's deadline mid-request.
    state.cancelNow = addMs(deadline(t, shown), MIN);
    return showAmountChanged(deadline(t, shown));
  }
  if (result === 'network') {
    $('#cancel-alert').innerHTML = `<p><strong>We couldn't reach ${t.course.name}'s booking system.</strong> Your tee time is still booked and nothing was cancelled. Try again in a moment.</p>`;
    $('#cancel-alert').hidden = false;
    $('#cancel-label').textContent = 'Try cancelling again';
    return;
  }

  const get = payback(t.course, state.tier, t.total);
  const trips = getTrips().map(x => (x.id === t.id ? { ...x, status: 'cancelled', payback: get } : x));
  saveTrips(trips);
  renderCancelled(t, get);
  go('cancelled');
});

function backToList() {
  renderList();
  go('list');
}
$('#keep-button').addEventListener('click', backToList);
$('[data-action="keep"]').addEventListener('click', e => {
  e.preventDefault();
  backToList();
});

// ---------- Cancelled ----------

function renderCancelled(t, get) {
  $('#cancelled-lede').textContent = `${tripTitle(t)} is cancelled, and the spot is open for someone else.`;
  const email = getAccount()?.email ?? t.email;
  $('#cancelled-notice').innerHTML = get.kind === 'refund'
    ? `<p>Your <strong>refund of ${money(get.amount)}</strong> is going back to the card you paid with. It can take 5 to 10 business days to show up. We sent the details to ${email}.</p>`
    : get.kind === 'raincheck'
      ? `<p>You have a <strong>rain check for ${money(get.amount)}</strong>. It's saved in your account and in an email to ${email}, and you can use it at either course.</p>`
      : `<p>You don't get anything back, because it was less than ${t.course.policy.at(-2).hours} hours before the tee time. We sent a cancellation email to ${email}.</p>`;
}

$('#back-to-list').addEventListener('click', backToList);

// ---------- Views and history ----------

const VIEW_TITLES = { list: 'My Tee Times', cancel: 'Cancel Your Tee Time?', cancelled: 'Tee Time Cancelled' };

function go(view, { push = true } = {}) {
  for (const name of Object.keys(VIEW_TITLES)) $(`#view-${name}`).hidden = name !== view;
  document.title = `${VIEW_TITLES[view]} - Davis County Golf (Prototype)`;
  const hash = view === 'cancel' ? `#cancel-${state.trip.id}` : view === 'cancelled' ? '#cancelled' : '';
  if (push) history.pushState({ view, trip: state.trip?.id }, '', `${location.pathname}${hash}`);
  $(`#view-${view} h1`).focus();
}

window.addEventListener('popstate', e => {
  const view = e.state?.view ?? 'list';
  // Going back to a cancel screen for a tee time that's already cancelled shows the list instead.
  if (view === 'cancel' && openCancel(e.state.trip, { push: false })) return;
  if (view === 'cancelled' && state.trip) return go('cancelled', { push: false });
  renderList();
  go('list', { push: false });
});

// ---------- Start ----------

renderList();
const deepLink = location.hash.match(/^#cancel-(.+)$/);
history.replaceState({ view: 'list' }, '', location.pathname);
if (deepLink) openCancel(deepLink[1]);
