import { useCallback, useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/galleryData';
import Reveal from './Reveal';

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeIndex, setActiveIndex] = useState(null);

  const visibleItems = useMemo(() => {
    if (selectedCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const activeItem = activeIndex !== null ? visibleItems[activeIndex] : null;

  const handleNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % visibleItems.length
    );
  }, [visibleItems.length]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
    );
  }, [visibleItems.length]);

  useEffect(() => {
    if (activeIndex === null) return undefined;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, handleNext, handlePrev]);

  return (
    <section id="gallery" className="section section--alt" aria-labelledby="gallery-heading">
      <div className="container">
        <Reveal className="section-header section-header--center">
          <span className="eyebrow">Visual Moments</span>
          <h2 id="gallery-heading" className="section-title">
            Inside Tea Post
          </h2>
          <p className="section-subtitle">
            Steaming kulhads, warm Maska Bun, evening lights, and relaxed open-air hangouts at
            Aarohi Galleria. Click any photo to inspect up close.
          </p>
        </Reveal>

        <div className="gallery-filters" role="tablist" aria-label="Gallery Categories">
          {GALLERY_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              className={`filter-pill ${selectedCategory === category ? 'is-active' : ''}`}
              onClick={() => {
                setSelectedCategory(category);
                setActiveIndex(null);
              }}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="gallery-grid">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className="gallery-item"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Open ${item.title} in lightbox`}
            >
              <img
                src={item.image}
                alt={item.alt}
                className="gallery-item__img"
                loading="lazy"
              />
              <span className="gallery-item__zoom" aria-hidden="true">
                <Maximize2 size={16} />
              </span>
              <span className="gallery-item__overlay">
                <span className="gallery-item__tag">{item.category}</span>
                <h3 className="gallery-item__title">{item.title}</h3>
              </span>
            </button>
          ))}
        </div>
      </div>

      {activeItem && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveIndex(null);
          }}
        >
          <div className="lightbox__dialog">
            <div className="lightbox__media">
              <button
                type="button"
                className="lightbox__close"
                onClick={() => setActiveIndex(null)}
                aria-label="Close image preview"
              >
                <X size={20} />
              </button>

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    className="lightbox__nav lightbox__nav--prev"
                    onClick={handlePrev}
                    aria-label="Previous image"
                  >
                    <ChevronLeft size={22} />
                  </button>
                  <button
                    type="button"
                    className="lightbox__nav lightbox__nav--next"
                    onClick={handleNext}
                    aria-label="Next image"
                  >
                    <ChevronRight size={22} />
                  </button>
                </>
              )}

              <img
                src={activeItem.image}
                alt={activeItem.alt}
                className="lightbox__img"
              />
            </div>

            <div className="lightbox__caption">
              <div>
                <h3>{activeItem.title}</h3>
                <p>{activeItem.caption}</p>
              </div>
              <span className="lightbox__counter">
                {activeIndex + 1} / {visibleItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
