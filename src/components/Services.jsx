import Photo from './Photo.jsx';
import { services } from '../data.js';

export default function Services() {
  return (
    <section id="services" className="section services anchor">
      <div className="wrap">
        <h2 className="h2 services__title">{services.title}</h2>

        <div className="svc-grid">
          {services.items.map((s) => (
            <article key={s.title} className="svc">
              <h3 className="svc__title">{s.title}</h3>
              <div className="svc__media">
                <Photo className="svc__img" src={s.img} alt={s.title} loading="lazy" />
              </div>
              <p className="svc__text">{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
