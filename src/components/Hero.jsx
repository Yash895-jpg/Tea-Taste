import { ArrowRight, Clock, MapPin, Star } from 'lucide-react';
import heroChaiImg from '../assets/images/hero-chai.jpg';
import { CAFE_INFO } from '../data/cafeInfo';
import { scrollToSection } from '../utils/formatters';

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-heading">
      <div className="hero__media" aria-hidden="true">
        <img
          src={heroChaiImg}
          alt="Steaming terracotta kulhad cups of Indian Masala Chai surrounded by whole spices at Tea Post"
          className="hero__img"
          fetchPriority="high"
        />
        <div className="hero__overlay" />
      </div>

      <div className="container hero__content">
        <div className="hero__text">
          <div className="hero__pill">
            <MapPin size={15} />
            <span>{CAFE_INFO.locationShort}</span>
          </div>

          <h1 id="hero-heading" className="hero__title">
            Every Sip Tells <em>a Story.</em>
          </h1>

          <p className="hero__description">
            Experience the warmth of authentic Indian chai, delicious snacks and unforgettable
            moments at Tea Post.
          </p>

          <div className="hero__actions">
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => scrollToSection('menu')}
            >
              <span>Explore Our Menu</span>
              <ArrowRight size={18} />
            </button>

            <button
              type="button"
              className="btn btn--outline-light"
              onClick={() => scrollToSection('contact')}
            >
              <MapPin size={18} />
              <span>Visit Our Café</span>
            </button>
          </div>

          <div className="hero__highlights">
            <div className="hero-stat">
              <span className="hero-stat__icon" aria-hidden="true">
                <Star size={18} fill="currentColor" />
              </span>
              <div>
                <span className="hero-stat__value">
                  {CAFE_INFO.googleRating} / 5 Rating
                </span>
                <span className="hero-stat__label">
                  Based on {CAFE_INFO.totalReviews} Google reviews
                </span>
              </div>
            </div>

            <div className="hero-stat">
              <span className="hero-stat__icon" aria-hidden="true">
                <Clock size={18} />
              </span>
              <div>
                <span className="hero-stat__value">Closes at 2:00 AM</span>
                <span className="hero-stat__label">Open daily in South Bopal</span>
              </div>
            </div>
          </div>
        </div>

        <aside className="hero__floating-card" aria-label="Café Quick Info">
          <span className="eyebrow" style={{ color: '#E8D5B7', marginBottom: '0.25rem' }}>
            Tonight at Aarohi Galleria
          </span>
          <h2>Brewed Fresh Till Late</h2>
          <p>
            Drop by behind Block D &amp; Bank of Baroda for steaming Masala Chai, Ginger Pudina,
            Maska Bun, and warm outdoor seating.
          </p>
          <button
            type="button"
            className="btn btn--primary btn--sm"
            style={{ width: '100%' }}
            onClick={() => scrollToSection('reviews')}
          >
            See Guest Highlights
          </button>
        </aside>
      </div>
    </section>
  );
}
