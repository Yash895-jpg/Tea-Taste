import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Star } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeInfo';
import { REVIEW_SUMMARY, REVIEW_THEMES } from '../data/reviewsData';
import Reveal from './Reveal';

export default function Reviews() {
  const [startIndex, setStartIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);

  useEffect(() => {
    const updateCardsPerView = () => {
      if (window.innerWidth < 768) {
        setCardsPerView(1);
      } else if (window.innerWidth < 1024) {
        setCardsPerView(2);
      } else {
        setCardsPerView(3);
      }
    };

    updateCardsPerView();
    window.addEventListener('resize', updateCardsPerView);
    return () => window.removeEventListener('resize', updateCardsPerView);
  }, []);

  const maxIndex = Math.max(0, REVIEW_THEMES.length - cardsPerView);
  const safeStart = Math.min(startIndex, maxIndex);
  const visibleThemes = REVIEW_THEMES.slice(safeStart, safeStart + cardsPerView);

  const handlePrev = () => {
    setStartIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => Math.min(maxIndex, prev + 1));
  };

  return (
    <section id="reviews" className="section" aria-labelledby="reviews-heading">
      <div className="container">
        <Reveal className="section-header">
          <span className="eyebrow">Verified Guest Feedback</span>
          <h2 id="reviews-heading" className="section-title">
            Loved by South Bopal&apos;s Chai Community
          </h2>
          <p className="section-subtitle">{REVIEW_SUMMARY.note}</p>
        </Reveal>

        <Reveal className="rating-banner">
          <div className="rating-banner__score">
            <span className="rating-banner__num">{REVIEW_SUMMARY.rating.toFixed(1)}</span>
            <div>
              <div className="rating-stars" aria-label={`${REVIEW_SUMMARY.rating} out of 5 stars`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    fill={i < 4 ? 'currentColor' : 'rgba(242, 176, 67, 0.45)'}
                  />
                ))}
              </div>
              <p className="rating-banner__meta">
                <strong>{REVIEW_SUMMARY.rating}/5</strong> average across{' '}
                <strong>{REVIEW_SUMMARY.totalReviews} {REVIEW_SUMMARY.platform}</strong>
              </p>
            </div>
          </div>

          <a
            href={CAFE_INFO.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--primary"
          >
            <span>Read More Reviews</span>
            <ExternalLink size={17} />
          </a>
        </Reveal>

        <div className="reviews-carousel-header">
          <p style={{ margin: 0, fontWeight: 600, color: 'var(--color-tea-brown)' }}>
            Top Verified Feedback Themes ({safeStart + 1}–
            {Math.min(safeStart + cardsPerView, REVIEW_THEMES.length)} of {REVIEW_THEMES.length})
          </p>

          <div className="carousel-controls">
            <button
              type="button"
              className="carousel-btn"
              onClick={handlePrev}
              disabled={safeStart === 0}
              aria-label="Previous review highlights"
            >
              <ChevronLeft size={19} />
            </button>
            <button
              type="button"
              className="carousel-btn"
              onClick={handleNext}
              disabled={safeStart >= maxIndex}
              aria-label="Next review highlights"
            >
              <ChevronRight size={19} />
            </button>
          </div>
        </div>

        <div className="reviews-grid">
          {visibleThemes.map((theme) => (
            <article key={theme.id} className="review-card">
              <div>
                <div className="review-card__top">
                  <span className="review-card__badge">{theme.badge}</span>
                  <div className="rating-stars" aria-label={`${theme.rating} star theme`}>
                    <Star size={15} fill="currentColor" />
                    <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--color-tea-brown)' }}>
                      {theme.rating}
                    </span>
                  </div>
                </div>
                <h3 className="review-card__title">{theme.title}</h3>
                <p className="review-card__text">{theme.summary}</p>
              </div>

              <div className="review-card__tags">
                {theme.tags.map((tag) => (
                  <span key={tag} className="review-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {maxIndex > 0 && (
          <div className="reviews-dots" role="tablist" aria-label="Review slides">
            {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={safeStart === idx}
                aria-label={`Show review highlights set ${idx + 1}`}
                className={`reviews-dot ${safeStart === idx ? 'is-active' : ''}`}
                onClick={() => setStartIndex(idx)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
