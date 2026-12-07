import { useMemo, useState } from 'react';
import { Info, Minus, Plus, Search, ShoppingBag, X } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menuData';
import { formatMenuPrice } from '../utils/formatters';
import Reveal from './Reveal';

export default function Menu({
  cartItems,
  onAddToCart,
  onUpdateQuantity,
  onOpenCart,
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const getCartQuantity = (id) => {
    const found = cartItems.find((item) => item.id === id);
    return found ? found.quantity : 0;
  };

  const totalTrayItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <section id="menu" className="section section--alt" aria-labelledby="menu-heading">
      <div className="container">
        <Reveal className="section-header">
          <span className="eyebrow">Freshly Brewed &amp; Prepared</span>
          <h2 id="menu-heading" className="section-title">
            Our Special Menu
          </h2>
          <p className="section-subtitle">
            Explore signature Indian chai blends, comforting café snacks, grilled sandwiches, and
            authentic Gujarati bites. Build a sample tray below to share or review before you visit.
          </p>
        </Reveal>

        <div className="menu-toolbar">
          <div className="menu-filters" role="tablist" aria-label="Menu Categories">
            {MENU_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={`filter-pill ${selectedCategory === category ? 'is-active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="menu-search-row">
            <div className="search-box">
              <Search size={17} className="search-box__icon" aria-hidden="true" />
              <label htmlFor="menu-search-input" className="sr-only">
                Search menu items by name
              </label>
              <input
                id="menu-search-input"
                type="search"
                className="search-box__input"
                placeholder="Search Masala Chai, Maska Bun, Handvo..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  type="button"
                  className="search-box__clear"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear menu search"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <div className="menu-notice">
              <Info size={16} aria-hidden="true" />
              <span>
                Sample ₹ prices are customizable in <code>src/data/menuData.js</code>.
              </span>
            </div>

            {totalTrayItems > 0 && (
              <button type="button" className="btn btn--primary btn--sm" onClick={onOpenCart}>
                <ShoppingBag size={16} />
                <span>View Order Tray ({totalTrayItems})</span>
              </button>
            )}
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <div className="menu-empty">
            <h3 style={{ marginTop: 0, color: 'var(--color-tea-brown)' }}>
              No matching menu items found
            </h3>
            <p style={{ color: 'var(--color-muted)', marginBottom: '1.25rem' }}>
              Try clearing your search or switching back to all categories.
            </p>
            <button
              type="button"
              className="btn btn--dark btn--sm"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
            >
              Show Full Menu
            </button>
          </div>
        ) : (
          <div className="menu-grid">
            {filteredItems.map((item) => {
              const qty = getCartQuantity(item.id);
              return (
                <article key={item.id} className="menu-card">
                  <div className="menu-card__media">
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="menu-card__img"
                      loading="lazy"
                      onError={(e) => {
                        if (item.fallbackImage && e.currentTarget.src !== item.fallbackImage) {
                          e.currentTarget.src = item.fallbackImage;
                        }
                      }}
                    />
                    <span className="menu-card__category">{item.category}</span>
                    {item.badge && <span className="menu-card__badge">{item.badge}</span>}
                  </div>

                  <div className="menu-card__body">
                    <div className="menu-card__top">
                      <h3 className="menu-card__title">{item.name}</h3>
                      <span
                        className="menu-card__veg"
                        title="Vegetarian"
                        aria-label="Vegetarian item"
                      />
                    </div>

                    <p className="menu-card__desc">{item.description}</p>

                    <div className="menu-card__footer">
                      <div className="menu-card__price">
                        <span className="menu-card__price-main">
                          {formatMenuPrice(item.price, item.priceLabel)}
                        </span>
                        <span className="menu-card__price-sub">
                          {item.price ? 'Editable demo ₹ price' : 'Ask counter for size & rate'}
                        </span>
                      </div>

                      {qty === 0 ? (
                        <button
                          type="button"
                          className="btn btn--dark btn--sm"
                          onClick={() => onAddToCart(item)}
                        >
                          <Plus size={15} />
                          <span>Add</span>
                        </button>
                      ) : (
                        <div className="qty-stepper" aria-label={`${item.name} quantity`}>
                          <button
                            type="button"
                            className="qty-stepper__btn"
                            onClick={() => onUpdateQuantity(item.id, qty - 1)}
                            aria-label={`Decrease ${item.name} quantity`}
                          >
                            <Minus size={14} />
                          </button>
                          <span className="qty-stepper__val">{qty}</span>
                          <button
                            type="button"
                            className="qty-stepper__btn"
                            onClick={() => onUpdateQuantity(item.id, qty + 1)}
                            aria-label={`Increase ${item.name} quantity`}
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
