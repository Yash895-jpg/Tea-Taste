import { Coffee, Facebook, Instagram, MapPin, Phone, Clock } from 'lucide-react';
import { CAFE_INFO, NAV_LINKS } from '../data/cafeInfo';
import { scrollToSection } from '../utils/formatters';

export default function Footer({ onNavigateSection, onNavigatePage }) {
  const year = new Date().getFullYear();

  const handleLinkClick = (sectionId) => {
    if (onNavigateSection) {
      onNavigateSection(sectionId);
    } else {
      scrollToSection(sectionId);
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand-mark" style={{ color: 'var(--color-cream)', marginBottom: '0.85rem' }}>
              <span className="brand-mark__icon" aria-hidden="true">
                <Coffee size={20} />
              </span>
              <span>
                {CAFE_INFO.brandName}
                <span className="brand-mark__sub">Aarohi Galleria</span>
              </span>
            </div>
            <p style={{ fontSize: '0.92rem', margin: 0, maxWidth: '32ch', opacity: 0.85 }}>
              Every Sip Tells a Story. Warm Indian chai, freshly prepared snacks, and relaxed
              open-air conversations in South Bopal, Ahmedabad.
            </p>
            <div className="social-links" aria-label="Social Media Links">
              <a
                href={CAFE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="Tea Post on Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href={CAFE_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="Tea Post on Facebook"
              >
                <Facebook size={18} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="footer__heading">Quick Links</h3>
            <ul className="footer__links">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="footer__link"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.id);
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              {onNavigatePage && (
                <>
                  <li>
                    <a
                      href="#login"
                      className="footer__link"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigatePage('login');
                      }}
                    >
                      Demo Sign In
                    </a>
                  </li>
                  <li>
                    <a
                      href="#register"
                      className="footer__link"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigatePage('register');
                      }}
                    >
                      Demo Register
                    </a>
                  </li>
                </>
              )}
            </ul>
          </div>

          <div>
            <h3 className="footer__heading">Visit Us</h3>
            <ul className="footer__links">
              <li style={{ display: 'flex', gap: '0.55rem', alignItems: 'flex-start' }}>
                <MapPin size={16} style={{ marginTop: '4px', flexShrink: 0, color: 'var(--color-accent)' }} />
                <span style={{ fontSize: '0.9rem' }}>{CAFE_INFO.address}</span>
              </li>
              <li style={{ display: 'flex', gap: '0.55rem', alignItems: 'center' }}>
                <Phone size={16} style={{ flexShrink: 0, color: 'var(--color-accent)' }} />
                <a href={CAFE_INFO.phoneHref} className="footer__link">
                  {CAFE_INFO.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer__heading">Opening Hours</h3>
            <div style={{ display: 'flex', gap: '0.55rem', alignItems: 'flex-start', fontSize: '0.92rem' }}>
              <Clock size={16} style={{ marginTop: '4px', flexShrink: 0, color: 'var(--color-accent)' }} />
              <div>
                <p style={{ margin: '0 0 0.35rem', color: 'var(--color-cream)', fontWeight: 600 }}>
                  {CAFE_INFO.hoursSummary}
                </p>
                <p style={{ margin: 0, fontSize: '0.84rem', opacity: 0.8 }}>
                  {CAFE_INFO.hoursNote}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p style={{ margin: 0 }}>
            &copy; {year} {CAFE_INFO.branchName}. All rights reserved.
          </p>
          <p style={{ margin: 0 }}>
            South Bopal, Ahmedabad · Crafted for Chai Lovers
          </p>
        </div>
      </div>
    </footer>
  );
}
