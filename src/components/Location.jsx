import { useState } from 'react';
import { Clock, MapPin, MessageCircle, Navigation, Phone, Send } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeInfo';
import Reveal from './Reveal';

const INITIAL_FORM = {
  name: '',
  phone: '',
  inquiryType: 'General Visit / Group Table',
  message: '',
};

export default function Location() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [preparedInquiry, setPreparedInquiry] = useState(null);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const cleanPhone = formData.phone.replace(/[^\d+]/g, '');
    if (cleanPhone.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 8) {
      nextErrors.message = 'Please add a short message (at least 8 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setPreparedInquiry(null);
      return;
    }

    setErrors({});
    const summaryText = `Hello Tea Post Aarohi Galleria!%0AName: ${encodeURIComponent(
      formData.name.trim()
    )}%0APhone: ${encodeURIComponent(
      formData.phone.trim()
    )}%0ATopic: ${encodeURIComponent(formData.inquiryType)}%0AMessage: ${encodeURIComponent(
      formData.message.trim()
    )}`;

    setPreparedInquiry({
      whatsappUrl: `${CAFE_INFO.whatsappHref}?text=${summaryText}`,
      name: formData.name.trim(),
    });
  };

  return (
    <section id="contact" className="section section--alt" aria-labelledby="contact-heading">
      <div className="container">
        <Reveal className="section-header">
          <span className="eyebrow">Visit &amp; Connect</span>
          <h2 id="contact-heading" className="section-title">
            Find Us at Aarohi Galleria
          </h2>
          <p className="section-subtitle">
            Drop by for a fresh cup of chai, get directions to South Bopal, or reach out directly by
            phone or WhatsApp.
          </p>
        </Reveal>

        <div className="contact-layout">
          <Reveal className="contact-card">
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.75rem',
                margin: '0 0 0.35rem',
                color: 'var(--color-tea-brown)',
              }}
            >
              {CAFE_INFO.branchName}
            </h3>
            <p style={{ margin: 0, color: 'var(--color-muted)', fontSize: '0.93rem' }}>
              South Bopal&apos;s neighbourhood chai café
            </p>

            <div className="contact-info-list">
              <div className="contact-info-item">
                <span className="contact-info-item__icon" aria-hidden="true">
                  <MapPin size={20} />
                </span>
                <div>
                  <h3>Address</h3>
                  <p>{CAFE_INFO.address}</p>
                </div>
              </div>

              <div className="contact-info-item">
                <span className="contact-info-item__icon" aria-hidden="true">
                  <Phone size={20} />
                </span>
                <div>
                  <h3>Phone</h3>
                  <a href={CAFE_INFO.phoneHref}>{CAFE_INFO.phoneDisplay}</a>
                </div>
              </div>

              <div className="contact-info-item">
                <span className="contact-info-item__icon" aria-hidden="true">
                  <Clock size={20} />
                </span>
                <div>
                  <h3>Opening Hours</h3>
                  <p>
                    <strong>{CAFE_INFO.hoursSummary}</strong>
                  </p>
                  <p style={{ fontSize: '0.82rem', marginTop: '0.2rem' }}>{CAFE_INFO.hoursNote}</p>
                </div>
              </div>
            </div>

            <div className="contact-quick-actions">
              <a
                href={CAFE_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary btn--sm"
              >
                <Navigation size={16} />
                <span>Get Directions</span>
              </a>

              <a href={CAFE_INFO.phoneHref} className="btn btn--dark btn--sm">
                <Phone size={16} />
                <span>Call Now</span>
              </a>

              <a
                href={CAFE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline btn--sm"
              >
                <MessageCircle size={16} />
                <span>WhatsApp</span>
              </a>
            </div>

            <div className="map-frame">
              <iframe
                title="Map showing Tea Post Aarohi Galleria in South Bopal, Ahmedabad"
                src={CAFE_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>

          <Reveal delay={100} className="contact-card">
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.75rem',
                margin: '0 0 0.4rem',
                color: 'var(--color-tea-brown)',
              }}
            >
              Send a Quick Café Inquiry
            </h3>
            <p style={{ margin: '0 0 1.4rem', color: 'var(--color-muted)', fontSize: '0.93rem' }}>
              Planning a group chai catch-up or want to confirm morning opening hours? Compose your
              message below to send directly via WhatsApp.
            </p>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-field">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  className={`form-control ${errors.name ? 'has-error' : ''}`}
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
                {errors.name && <span className="form-error">{errors.name}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="contact-phone">Phone Number</label>
                <input
                  id="contact-phone"
                  type="tel"
                  className={`form-control ${errors.phone ? 'has-error' : ''}`}
                  placeholder="+91 98XXX XXXXX"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
                {errors.phone && <span className="form-error">{errors.phone}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="contact-topic">Inquiry Topic</label>
                <select
                  id="contact-topic"
                  className="form-control"
                  value={formData.inquiryType}
                  onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                >
                  <option value="General Visit / Group Table">General Visit / Group Table</option>
                  <option value="Morning Opening Hours Check">Morning Opening Hours Check</option>
                  <option value="Menu & Takeaway Inquiry">Menu &amp; Takeaway Inquiry</option>
                  <option value="Feedback">Guest Feedback</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  rows="4"
                  className={`form-control ${errors.message ? 'has-error' : ''}`}
                  placeholder="Write your question or group visit details..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
                {errors.message && <span className="form-error">{errors.message}</span>}
              </div>

              <button type="submit" className="btn btn--dark">
                <Send size={16} />
                <span>Prepare WhatsApp Inquiry</span>
              </button>

              {preparedInquiry && (
                <div className="form-status" role="status">
                  <div>
                    <strong>Ready to send, {preparedInquiry.name}!</strong> Because this site has no
                    backend mail server connected, click below to send your message directly to Tea
                    Post on WhatsApp or call us.
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                    <a
                      href={preparedInquiry.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--primary btn--sm"
                    >
                      <MessageCircle size={15} />
                      <span>Send on WhatsApp</span>
                    </a>
                    <a href={CAFE_INFO.phoneHref} className="btn btn--outline btn--sm">
                      <Phone size={15} />
                      <span>Call {CAFE_INFO.phoneDisplay}</span>
                    </a>
                  </div>
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
