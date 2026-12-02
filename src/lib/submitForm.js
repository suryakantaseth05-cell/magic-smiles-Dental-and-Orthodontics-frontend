// Posts the contact form as JSON to VITE_FORM_ENDPOINT (Formspree, Getform, your own API...).
// Without an endpoint, dev mode pretends to succeed so you can test the UI;
// a production build reports a failure instead of silently dropping messages.
export async function submitForm(values) {
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT;

  if (!endpoint) {
    if (import.meta.env.DEV) {
      console.warn('[contact form] VITE_FORM_ENDPOINT is not set. Simulating success in dev only.', values);
      return;
    }
    throw new Error('Form endpoint is not configured');
  }

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(values),
  });
  if (!res.ok) throw new Error(`Form request failed (${res.status})`);
}
