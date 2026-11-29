// Sign in, create an account, or reset a password. One account works at both courses.
// The practice password is "practice"; any email works. #create and #forgot switch views.

import { $, $$, params, storage, fakeServer, setAccount } from './core.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const emailRule = v => (!v ? 'Enter your email.'
  : EMAIL_RE.test(v) ? '' : 'That does not look like an email address. Use the format name@example.com.');

// Only send people back to a page on this site.
function nextUrl() {
  try {
    const url = new URL(params.get('next') ?? './', location.href);
    return url.origin === location.origin ? url.href : './';
  } catch { return './'; }
}

const hold = storage.get('hold');
if (hold && params.get('next')?.includes('tee=')) {
  $('#hold-notice').innerHTML = `We're holding <strong>${hold}</strong> for 10 minutes while you sign in.`;
  $('#hold-notice').hidden = false;
  $('#signin-heading').textContent = 'Sign in to finish booking';
}

function finish(account) {
  setAccount(account);
  storage.set('hold', null);
  location.replace(nextUrl());
}

// Wires up one form: inline errors that clear as you type, a loading button, and a submit handler.
function setupForm(form, busyLabel, rules, onSubmit) {
  const btn = $('button[type="submit"]', form);
  const label = $('.label', btn);
  const idle = label.textContent;
  const status = $('[id$="-status"]', form);
  let busy = false;

  function validate(names = Object.keys(rules)) {
    let first = null;
    for (const name of names) {
      const input = form[name];
      const message = rules[name](input.value.trim());
      $(`#${input.id}-error`).textContent = message;
      input.setAttribute('aria-invalid', String(Boolean(message)));
      if (message && !first) first = input;
    }
    return first;
  }

  form.addEventListener('input', e => {
    if (e.target.getAttribute('aria-invalid') === 'true') validate([e.target.name]);
  });

  function setBusy(on) {
    busy = on;
    btn.classList.toggle('is-loading', on);
    // aria-disabled instead of disabled so focus stays on the button while it works.
    btn.setAttribute('aria-disabled', String(on));
    form.setAttribute('aria-busy', String(on));
    label.textContent = on ? busyLabel : idle;
    status.textContent = on ? busyLabel : '';
  }

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (busy) return;
    const invalid = validate();
    if (invalid) return invalid.focus();
    setBusy(true);
    await onSubmit();
    setBusy(false);
  });
}

// ---------- Sign in ----------

const signinForm = $('#signin-form');
setupForm(signinForm, 'Signing in...', {
  email: emailRule,
  password: v => (v ? '' : 'Enter your password.'),
}, async () => {
  $('#signin-alert').hidden = true;
  const ok = await fakeServer(() => signinForm.password.value === 'practice');
  if (ok) return finish({ name: '', email: signinForm.email.value.trim(), seasonPass: false });
  // Focus stays in the form on the password, and the alert is announced.
  $('#signin-alert').innerHTML = '<p><strong>That email and password don\'t match.</strong> Check the password and try again. On this practice site it\'s <code>practice</code>.</p>';
  $('#signin-alert').hidden = false;
  for (const input of $$('input', signinForm)) input.setAttribute('aria-invalid', 'true');
  signinForm.password.select();
});

// ---------- Create an account ----------

const createForm = $('#create-form');
setupForm(createForm, 'Creating your account...', {
  name: v => (v ? '' : 'Enter your name. It goes on your tee times.'),
  email: emailRule,
  password: v => (v.length >= 8 ? '' : `Use at least 8 characters. That's ${v.length} so far.`),
}, async () => {
  await fakeServer(() => true);
  finish({ name: createForm.name.value.trim(), email: createForm.email.value.trim(), seasonPass: false });
});

// ---------- Forgot password ----------

const forgotForm = $('#forgot-form');
setupForm(forgotForm, 'Sending...', { email: emailRule }, async () => {
  await fakeServer(() => true);
  // Same message whether or not the account exists, so the form can't be used to look up emails.
  $('#forgot-sent').innerHTML = `<p>If there's an account for <strong>${forgotForm.email.value.trim()}</strong>, we sent it a link to set a new password. The link works for 1 hour.</p>
    <p class="hint">On this practice site no email is sent. The password is <code>practice</code>.</p>`;
  $('#forgot-sent').hidden = false;
  forgotForm.hidden = true;
  // The form (and the focused button) just disappeared, so move focus to the message, which reads it out.
  $('#forgot-sent').focus();
});

// ---------- Views ----------

const VIEWS = { signin: 'Sign In', create: 'Create an Account', forgot: 'Reset Your Password' };

function showView({ focus = true } = {}) {
  const view = location.hash.slice(1) in VIEWS ? location.hash.slice(1) : 'signin';
  for (const name of Object.keys(VIEWS)) $(`#view-${name}`).hidden = name !== view;
  if (view === 'forgot') {
    forgotForm.hidden = false;
    $('#forgot-sent').hidden = true;
  }
  document.title = `${VIEWS[view]} - Davis County Golf (Prototype)`;
  if (focus) $(`#view-${view} h1`).focus();
}

window.addEventListener('hashchange', () => showView());
showView({ focus: location.hash.slice(1) in VIEWS });
