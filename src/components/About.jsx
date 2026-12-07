import { CheckCircle2, ArrowRight } from 'lucide-react';
import aboutCafeImg from '../assets/images/about-cafe.jpg';
import Reveal from './Reveal';
import { scrollToSection } from '../utils/formatters';

const ABOUT_PILLARS = [
  'Delicious varieties of chai',
  'Fresh & tasty café snacks',
  'Relaxed outdoor seating',
  'Comfortable hangout vibe',
  'Pocket-friendly pricing',
  'Friendly customer service',
];

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container about-grid">
        <Reveal className="about-media">
          <div className="about-media__frame">
            <img
              src={aboutCafeImg}
              alt="Cozy open-air evening seating at Tea Post – Aarohi Galleria in South Bopal"
              loading="lazy"
            />
          </div>
          <div className="about-media__badge">
            <p className="about-media__badge-title">Open Until 2:00 AM</p>
            <p className="about-media__badge-text">
              Your neighbourhood chai corner in South Bopal for unhurried evenings and late-night
              conversations.
            </p>
          </div>
        </Reveal>

        <Reveal delay={100} className="about-body">
          <span className="eyebrow">Our Story &amp; Atmosphere</span>
          <h2 id="about-heading" className="section-title">
            A Perfect Place for Chai &amp; Conversations
          </h2>

          <p>
            Nestled at Aarohi Galleria on Arohi Crest Road in South Bopal, Tea Post is crafted to
            feel like your second living room — where the aroma of freshly crushed ginger and
            cardamom greets you the moment you arrive.
          </p>
          <p>
            Whether you are stopping in for an energizing morning cup, meeting college friends over
            warm Maska Bun, or sharing late-night Handvo with family under the open sky, every detail
            is built around comfort, cleanliness, and genuine hospitality.
          </p>

          <ul className="about-pillars">
            {ABOUT_PILLARS.map((pillar) => (
              <li key={pillar} className="about-pillar">
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>{pillar}</span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="btn btn--dark"
            onClick={() => scrollToSection('menu')}
          >
            <span>Browse Our Special Menu</span>
            <ArrowRight size={17} />
          </button>
        </Reveal>
      </div>
    </section>
  );
}
