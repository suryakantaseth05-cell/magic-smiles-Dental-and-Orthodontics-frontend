import { useState } from 'react';
import { cookies } from '../data.js';

const KEY = 'magic-smiles-cookies-accepted';

function alreadyAccepted() {
  try {
    return window.localStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
}

export default function CookieBanner() {
  const [visible, setVisible] = useState(() => !alreadyAccepted());

  if (!visible) return null;

  const accept = () => {
    try {
      window.localStorage.setItem(KEY, '1');
    } catch {
      /* storage unavailable: just hide it for this visit */
    }
    setVisible(false);
  };

  return (
    <aside className="cookies" aria-label="Cookie notice">
      <h2 className="cookies__title">{cookies.title}</h2>
      <p>{cookies.text}</p>
      <button type="button" className="btn btn--primary" onClick={accept}>
        {cookies.accept}
      </button>
    </aside>
  );
}
