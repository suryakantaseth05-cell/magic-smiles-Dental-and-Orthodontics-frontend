import { useState } from 'react';
import { business, contact } from '../data.js';
import { submitForm } from '../lib/submitForm.js';
import Rich from './Rich.jsx';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [values, setValues] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [emailError, setEmailError] = useState('');

  const onChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!EMAIL_RE.test(values.email.trim())) {
      setEmailError('Enter a valid email address.');
      return;
    }
    setEmailError('');
    setStatus('sending');
    try {
      await submitForm({ ...values, email: values.email.trim() });
      setValues({ name: '', email: '', message: '' });
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="section contact anchor">
      <div className="wrap">
        <h2 className="h2 contact__title">{contact.title}</h2>

        <div className="contact__grid">
          <form className="form" onSubmit={onSubmit} noValidate>
            <h3 className="form__title">{contact.formTitle}</h3>

            <div className="field">
              <label htmlFor="cf-name">Name</label>
              <input id="cf-name" name="name" type="text" autoComplete="name" value={values.name} onChange={onChange} />
            </div>

            <div className="field">
              <label htmlFor="cf-email">Email*</label>
              <input
                id="cf-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={values.email}
                onChange={onChange}
                aria-invalid={emailError ? 'true' : 'false'}
                aria-describedby={emailError ? 'cf-email-error' : undefined}
              />
              {emailError && (
                <p id="cf-email-error" className="field__error">
                  {emailError}
                </p>
              )}
            </div>

            <div className="field">
              <label htmlFor="cf-message">Message</label>
              <textarea id="cf-message" name="message" rows="5" value={values.message} onChange={onChange} />
            </div>

            <button className="btn btn--primary" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send'}
            </button>

            <div aria-live="polite" className="form__status">
              {status === 'sent' && <p className="form__ok">Message sent. We’ll be in touch soon.</p>}
              {status === 'error' && (
                <p className="form__bad">
                  We couldn’t send your message. Please call <a href={business.phoneHref}>{business.phone}</a>.
                </p>
              )}
            </div>

            <p className="form__legal">
              This site is protected by reCAPTCHA and the Google{' '}
              <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">
                Privacy Policy
              </a>{' '}
              and{' '}
              <a href="https://policies.google.com/terms" target="_blank" rel="noreferrer">
                Terms of Service
              </a>{' '}
              apply.
            </p>
          </form>

          <div className="visit">
            <h3 className="visit__title">{contact.introTitle}</h3>
            <p className="visit__intro">
              <Rich parts={contact.intro} />
            </p>

            <address className="visit__address">
              <strong>{business.shortName}</strong>
              <span>{business.address}</span>
              <span>
                📞 Call us at <a href={business.phoneHref}>{business.phone}</a> to schedule your appointment today!
              </span>
            </address>

            <div className="visit__map">
              <iframe
                title="Map to Magic Smiles Dental & Orthodontics"
                src={contact.mapSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <a className="btn btn--accent" href={contact.directionsHref} target="_blank" rel="noreferrer">
              Get directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
