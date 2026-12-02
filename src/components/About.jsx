import Photo from './Photo.jsx';
import { about, photos } from '../data.js';

export default function About() {
  return (
    <section id="about" className="section about anchor">
      <div className="wrap">
        <div className="about__shell">
          <div className="about__media">
            <div className="about__media-accent" aria-hidden="true" />
            <Photo className="about__img" src={photos.about} alt={about.subtitle} loading="lazy" />
          </div>

          <div className="about__copy">
            <h2 className="h2 about__title">{about.title}</h2>
            <h3 className="about__sub">{about.subtitle}</h3>
            <div className="about__paragraphs">
              {about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
