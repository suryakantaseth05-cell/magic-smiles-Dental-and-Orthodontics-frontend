import Photo from './Photo.jsx';
import { business, hero, photos } from '../data.js';

export default function Hero() {
  return (
    <section id="home" className="section hero anchor">
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <h1 className="hero__title">{hero.title}</h1>
          <p className="hero__sub">{hero.sub}</p>
          <div className="hero__actions">
            <a className="btn btn--primary" href="#contact">
              <span>{hero.cta}</span>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
            <a className="btn btn--outline" href={business.phoneHref}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span>{business.phone}</span>
            </a>
          </div>
        </div>

        <div className="hero__photo">
          <div className="hero__frame-offset" aria-hidden="true" />
          <div className="hero__frame">
            <Photo className="hero__img" src={photos.hero} alt={business.name} fetchPriority="high" />
          </div>
        </div>
      </div>
    </section>
  );
}
