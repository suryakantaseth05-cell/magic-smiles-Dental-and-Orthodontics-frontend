import { business, footer, nav, photos } from '../data.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <div className="footer__brand-col">
          <a className="footer__logo" href="#home" aria-label={`${business.name}, home`}>
            <span className="logo-badge logo-badge--footer">
              <img src={photos.logo} alt="Magic Smiles Dental" height="44" />
            </span>
            <span className="footer__brand-name">{business.name}</span>
          </a>

          <ul className="footer__nav">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <address className="footer__contact">
          <strong>{business.name}</strong>
          <span>{business.address}</span>
          <a href={business.phoneHref}>{business.phone}</a>
        </address>
      </div>

      <div className="wrap footer__legal">
        <p>{footer.copyright}</p>
        <p>{footer.credit}</p>
      </div>
    </footer>
  );
}
