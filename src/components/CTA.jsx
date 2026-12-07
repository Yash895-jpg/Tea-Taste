import { ArrowRight, MapPin } from 'lucide-react';
import Reveal from './Reveal';
import { scrollToSection } from '../utils/formatters';

export default function CTA() {
  return (
    <section className="section" aria-labelledby="cta-heading">
      <div className="container">
        <Reveal className="cta-section">
          <span className="eyebrow" style={{ color: '#E8D5B7' }}>
            South Bopal&apos;s Late-Night Chai Hub
          </span>
          <h2 id="cta-heading" className="cta-section__title">
            Your Perfect Chai Break Awaits!
          </h2>
          <p className="cta-section__desc">
            Good chai, delicious snacks and great conversations. Visit Tea Post today!
          </p>

          <div className="cta-section__actions">
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => scrollToSection('contact')}
            >
              <MapPin size={18} />
              <span>Visit Us</span>
            </button>
            <button
              type="button"
              className="btn btn--outline-light"
              onClick={() => scrollToSection('menu')}
            >
              <span>Explore Menu</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
