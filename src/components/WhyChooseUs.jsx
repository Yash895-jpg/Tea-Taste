import { Coffee, Trees, Users, Wallet } from 'lucide-react';
import { WHY_CHOOSE_FEATURES } from '../data/whyChooseData';
import Reveal from './Reveal';

const ICON_MAP = {
  Coffee,
  Wallet,
  Trees,
  Users,
};

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="section" aria-labelledby="why-us-heading">
      <div className="container">
        <Reveal className="section-header section-header--center">
          <span className="eyebrow">Why Guests Love Us</span>
          <h2 id="why-us-heading" className="section-title">
            The Tea Post Experience
          </h2>
          <p className="section-subtitle">
            Thoughtfully brewed chai, welcoming open-air seating, and everyday comfort in the heart
            of South Bopal.
          </p>
        </Reveal>

        <div className="features-grid">
          {WHY_CHOOSE_FEATURES.map((feature, index) => {
            const IconComponent = ICON_MAP[feature.icon] || Coffee;
            return (
              <Reveal key={feature.id} delay={index * 75} className="feature-card">
                <div className="feature-card__icon" aria-hidden="true">
                  <IconComponent size={24} />
                </div>
                <span className="feature-card__accent">{feature.accent}</span>
                <h3 className="feature-card__title">{feature.title}</h3>
                <p className="feature-card__desc">{feature.description}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
