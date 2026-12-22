// The native form also posts directly over HTTPS when scripts are unavailable.
async function handleFormSubmit(e) {
  e.preventDefault();
  const form = e.currentTarget;
  const status = document.getElementById('formStatus');
  const button = form.querySelector('button[type="submit"]');
  if (button.disabled || !form.reportValidity()) return;
  const endpoint = form.action;
  if (!/^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(endpoint)) {
    status.textContent = 'Online enquiries are not yet enabled. Please use the email link.';
    return;
  }
  const data = new FormData(form);
  for (const key of ['name', 'email', 'service', 'message']) {
    if (!String(data.get(key) || '').trim()) {
      status.textContent = 'Please complete all required fields.';
      return;
    }
  }
  button.disabled = true;
  status.textContent = 'Sending your enquiry…';
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      body: data,
      headers: { Accept: 'application/json' },
      credentials: 'omit',
      redirect: 'error',
      signal: controller.signal
    });
    if (!response.ok) throw new Error('Submission failed');
    form.reset();
    status.textContent = '';
    form.hidden = true;
    const confirmation = document.getElementById('formSuccess');
    confirmation.hidden = false;
    confirmation.focus();
  } catch {
    status.textContent = 'We could not confirm delivery. Please try again or use the email link.';
  } finally {
    clearTimeout(timeout);
    button.disabled = false;
  }
}
document.getElementById('contactForm').addEventListener('submit', handleFormSubmit);
