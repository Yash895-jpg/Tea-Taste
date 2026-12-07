import { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Coffee,
  LogIn,
  LogOut,
  Menu as MenuIcon,
  ShoppingBag,
  UserPlus,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { CAFE_INFO, NAV_LINKS } from '../data/cafeInfo';
import { getUserInitials } from '../utils/demoAuth';

export default function Navbar({
  activeSection,
  activePage,
  isScrolled,
  cartCount,
  onOpenCart,
  onNavigatePage,
  onNavigateSection,
  demoUser,
  onDemoLogout,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setProfileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const onPointerDown = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleSectionClick = (sectionId) => {
    setMobileOpen(false);
    setProfileOpen(false);
    onNavigateSection(sectionId);
  };

  const handlePageClick = (page) => {
    setMobileOpen(false);
    setProfileOpen(false);
    onNavigatePage(page);
  };

  const handleOrderClick = () => {
    setMobileOpen(false);
    setProfileOpen(false);
    if (cartCount > 0) {
      onOpenCart();
    } else {
      onNavigateSection('menu');
    }
  };

  const handleLogoutClick = () => {
    setMobileOpen(false);
    setProfileOpen(false);
    onDemoLogout();
  };

  const useSolidNavbar = isScrolled || activePage !== 'home';
  const firstName = demoUser ? demoUser.fullName.trim().split(/\s+/)[0] : '';

  return (
    <>
      <header className={`navbar ${useSolidNavbar ? 'navbar--scrolled' : 'navbar--top'}`}>
        <div className="container navbar__inner">
          <a
            href="#home"
            className="brand-mark"
            onClick={(e) => {
              e.preventDefault();
              handleSectionClick('home');
            }}
            aria-label={`${CAFE_INFO.brandName} Home`}
          >
            <span className="brand-mark__icon" aria-hidden="true">
              <Coffee size={20} strokeWidth={2.2} />
            </span>
            <span>
              {CAFE_INFO.brandName}
              <span className="brand-mark__sub">Aarohi Galleria</span>
            </span>
          </a>

          <nav aria-label="Primary Navigation">
            <ul className="navbar__links">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className={`navbar__link ${
                      activePage === 'home' && activeSection === link.id ? 'is-active' : ''
                    }`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleSectionClick(link.id);
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="navbar__actions">
            <button
              type="button"
              className="cart-trigger"
              onClick={onOpenCart}
              aria-label={`Open order tray (${cartCount} items)`}
            >
              <ShoppingBag size={18} />
              {cartCount > 0 && <span className="cart-trigger__badge">{cartCount}</span>}
            </button>

            {demoUser ? (
              <div className="profile-menu" ref={profileRef}>
                <button
                  type="button"
                  className="profile-trigger"
                  onClick={() => setProfileOpen((prev) => !prev)}
                  aria-expanded={profileOpen}
                  aria-haspopup="menu"
                  aria-label="Open demo profile menu"
                >
                  <span className="profile-avatar" aria-hidden="true">
                    {getUserInitials(demoUser.fullName)}
                  </span>
                  <span className="profile-trigger__name">{firstName}</span>
                  <ChevronDown
                    size={15}
                    className={`profile-trigger__chevron ${profileOpen ? 'is-open' : ''}`}
                  />
                </button>

                {profileOpen && (
                  <div className="profile-dropdown" role="menu" aria-label="Demo User Profile">
                    <div className="profile-dropdown__header">
                      <div className="profile-dropdown__badge">Frontend Demo Profile</div>
                      <p className="profile-dropdown__name">{demoUser.fullName}</p>
                      <p className="profile-dropdown__meta">{demoUser.email}</p>
                      {demoUser.phone && (
                        <p className="profile-dropdown__meta">{demoUser.phone}</p>
                      )}
                    </div>

                    <div className="profile-dropdown__list">
                      <button
                        type="button"
                        role="menuitem"
                        className="profile-dropdown__item"
                        onClick={() => {
                          setProfileOpen(false);
                          onOpenCart();
                        }}
                      >
                        <ShoppingBag size={16} />
                        <span>Your Chai Tray ({cartCount})</span>
                      </button>

                      <button
                        type="button"
                        role="menuitem"
                        className="profile-dropdown__item"
                        onClick={() => handleSectionClick('menu')}
                      >
                        <UtensilsCrossed size={16} />
                        <span>Explore Menu</span>
                      </button>

                      <button
                        type="button"
                        role="menuitem"
                        className="profile-dropdown__item profile-dropdown__item--danger"
                        onClick={handleLogoutClick}
                      >
                        <LogOut size={16} />
                        <span>Demo Logout</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                type="button"
                className={`navbar__auth-btn ${activePage === 'login' ? 'is-active' : ''}`}
                onClick={() => handlePageClick('login')}
              >
                <LogIn size={16} />
                <span>Sign In</span>
              </button>
            )}

            <button
              type="button"
              className="btn btn--primary btn--sm navbar__order-btn"
              onClick={handleOrderClick}
            >
              Order Now
            </button>

            <button
              type="button"
              className="hamburger-btn"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
            >
              <MenuIcon size={21} />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-navigation-drawer"
        className={`mobile-menu ${mobileOpen ? 'is-open' : ''}`}
        aria-hidden={!mobileOpen}
      >
        <div
          className="mobile-menu__backdrop"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
        <aside className="mobile-menu__panel" aria-label="Mobile Navigation">
          <div>
            <div className="mobile-menu__header">
              <span className="brand-mark" style={{ fontSize: '1.35rem' }}>
                <span className="brand-mark__icon" aria-hidden="true">
                  <Coffee size={18} />
                </span>
                <span>
                  {CAFE_INFO.brandName}
                  <span className="brand-mark__sub">South Bopal</span>
                </span>
              </span>
              <button
                type="button"
                className="mobile-menu__close"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
              >
                <X size={20} />
              </button>
            </div>

            {demoUser && (
              <div className="mobile-profile-card">
                <span className="profile-avatar" aria-hidden="true">
                  {getUserInitials(demoUser.fullName)}
                </span>
                <div style={{ minWidth: 0 }}>
                  <span className="mobile-profile-card__tag">Demo Profile</span>
                  <p className="mobile-profile-card__name">{demoUser.fullName}</p>
                  <p className="mobile-profile-card__email">{demoUser.email}</p>
                </div>
              </div>
            )}

            <ul className="mobile-menu__nav">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    className={`mobile-menu__link ${
                      activePage === 'home' && activeSection === link.id ? 'is-active' : ''
                    }`}
                    onClick={() => handleSectionClick(link.id)}
                  >
                    <span>{link.label}</span>
                    <ChevronRight size={17} />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="mobile-menu__footer">
            {demoUser ? (
              <button
                type="button"
                className="btn btn--outline"
                style={{ width: '100%' }}
                onClick={handleLogoutClick}
              >
                <LogOut size={16} />
                <span>Demo Logout</span>
              </button>
            ) : (
              <div className="mobile-auth-actions">
                <button
                  type="button"
                  className="btn btn--outline btn--sm"
                  style={{ flex: 1 }}
                  onClick={() => handlePageClick('login')}
                >
                  <LogIn size={15} />
                  <span>Sign In</span>
                </button>
                <button
                  type="button"
                  className="btn btn--dark btn--sm"
                  style={{ flex: 1 }}
                  onClick={() => handlePageClick('register')}
                >
                  <UserPlus size={15} />
                  <span>Register</span>
                </button>
              </div>
            )}

            <button
              type="button"
              className="btn btn--primary"
              style={{ width: '100%' }}
              onClick={handleOrderClick}
            >
              Order Now {cartCount > 0 ? `(${cartCount})` : ''}
            </button>
            <p className="mobile-menu__meta">
              {CAFE_INFO.hoursSummary} · {CAFE_INFO.phoneDisplay}
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
