import TopBar from './components/TopBar.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import WhyChoose from './components/WhyChoose.jsx';
import Services from './components/Services.jsx';
import FunZone from './components/FunZone.jsx';
import About from './components/About.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import CookieBanner from './components/CookieBanner.jsx';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <TopBar />
      <Header />
      <main id="main">
        <Hero />
        <WhyChoose />
        <Services />
        <FunZone />
        <About />
        <Contact />
      </main>
      <Footer />
      <CookieBanner />
    </>
  );
}
