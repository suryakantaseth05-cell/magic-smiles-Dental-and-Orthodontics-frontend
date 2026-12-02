import Photo from './Photo.jsx';
import { photos, whyChoose } from '../data.js';
import Rich from './Rich.jsx';

const ICONS = [
  // 1. Comprehensive Dental & Orthodontic Care (Shield + Sparkle)
  <svg key="0" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="M9 12l2 2 4-4" />
  </svg>,
  // 2. Flexible Payment Options (Card)
  <svg key="1" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="5" width="20" height="14" rx="3" />
    <line x1="2" y1="10" x2="22" y2="10" />
  </svg>,
  // 3. Comfort Comes First (Feather / Sparkles)
  <svg key="2" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z" />
  </svg>,
  // 4. Family-Friendly Dentistry (Heart)
  <svg key="3" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>,
];

export default function WhyChoose() {
  return (
    <section className="section why">
      <div className="wrap why__grid">
        <div className="why__main">
          <div className="why__header">
            <h2 className="h2">{whyChoose.title}</h2>
            <p className="why__lead">{whyChoose.lead}</p>
          </div>

          <ul className="why__cards">
            {whyChoose.reasons.map((r, idx) => (
              <li key={r.title} className="why__card">
                <div className="why__card-top">
                  <span className="why__icon">{ICONS[idx % ICONS.length]}</span>
                  <span className="why__num">0{idx + 1}</span>
                </div>
                <h3 className="why__item-title">{r.title}</h3>
                <p className="why__item-text">
                  <Rich parts={r.body} />
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="why__media">
          <div className="why__media-frame">
            <Photo src={photos.whyChoose} alt="Magic Smiles Dental and Orthodontics" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
}
