import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowUp, CheckCircle2, X } from 'lucide-react';
import { NAV_LINKS } from './data/cafeInfo';
import { useActiveSection } from './hooks/useActiveSection';
import { scrollToSection } from './utils/formatters';
import { clearDemoSession, getDemoSession, saveDemoSession } from './utils/demoAuth';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import WhyChooseUs from './components/WhyChooseUs';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import Location from './components/Location';
import CTA from './components/CTA';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';

const CART_STORAGE_KEY = 'teapost_aarohi_tray_v1';

export default function App() {
  const sectionIds = useMemo(() => NAV_LINKS.map((link) => link.id), []);
  const { activeSection, isScrolled } = useActiveSection(sectionIds);

  const [activePage, setActivePage] = useState('home');
  const [authPrefillEmail, setAuthPrefillEmail] = useState('');
  const [pendingSection, setPendingSection] = useState(null);
  const [demoUser, setDemoUser] = useState(() => getDemoSession());
  const [statusToast, setStatusToast] = useState('');

  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota or privacy mode restrictions
    }
  }, [cartItems]);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (activePage === 'home' && pendingSection) {
      const target = pendingSection;
      setPendingSection(null);
      window.requestAnimationFrame(() => {
        scrollToSection(target);
      });
    }
  }, [activePage, pendingSection]);

  useEffect(() => {
    if (!statusToast) return undefined;
    const timer = window.setTimeout(() => setStatusToast(''), 4000);
    return () => window.clearTimeout(timer);
  }, [statusToast]);

  const handleNavigatePage = useCallback((page, prefill = '') => {
    setAuthPrefillEmail(prefill);
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNavigateSection = useCallback(
    (sectionId) => {
      if (activePage !== 'home') {
        setPendingSection(sectionId);
        setActivePage('home');
      } else {
        scrollToSection(sectionId);
      }
    },
    [activePage]
  );

  const handleDemoAuthSuccess = useCallback((profile, toastText) => {
    const session = saveDemoSession(profile);
    setDemoUser(session);
    setActivePage('home');
    setStatusToast(toastText);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleDemoLogout = useCallback(() => {
    clearDemoSession();
    setDemoUser(null);
    setStatusToast('Signed out of your frontend demo session.');
  }, []);

  const handleAddToCart = useCallback((item) => {
    setCartItems((prev) => {
      const existing = prev.find((entry) => entry.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.id === item.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  }, []);

  const handleUpdateQuantity = useCallback((id, nextQuantity) => {
    setCartItems((prev) => {
      if (nextQuantity <= 0) {
        return prev.filter((entry) => entry.id !== id);
      }
      return prev.map((entry) =>
        entry.id === id ? { ...entry, quantity: nextQuantity } : entry
      );
    });
  }, []);

  const handleRemoveItem = useCallback((id) => {
    setCartItems((prev) => prev.filter((entry) => entry.id !== id));
  }, []);

  const handleClearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar
        activeSection={activeSection}
        activePage={activePage}
        isScrolled={isScrolled}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onNavigatePage={handleNavigatePage}
        onNavigateSection={handleNavigateSection}
        demoUser={demoUser}
        onDemoLogout={handleDemoLogout}
      />

      {statusToast && (
        <div className="demo-toast" role="status" aria-live="polite">
          <CheckCircle2 size={18} aria-hidden="true" />
          <span>{statusToast}</span>
          <button
            type="button"
            className="demo-toast__close"
            onClick={() => setStatusToast('')}
            aria-label="Dismiss notification"
          >
            <X size={15} />
          </button>
        </div>
      )}

      <main id="main-content">
        {activePage === 'login' && (
          <LoginPage
            prefillEmail={authPrefillEmail}
            onDemoLogin={(profile) =>
              handleDemoAuthSuccess(
                profile,
                `Signed in to Demo Mode as ${profile.fullName}.`
              )
            }
            onNavigatePage={handleNavigatePage}
          />
        )}

        {activePage === 'register' && (
          <RegisterPage
            prefillEmail={authPrefillEmail}
            onDemoRegister={(profile) =>
              handleDemoAuthSuccess(
                profile,
                `Demo profile saved locally for ${profile.fullName}.`
              )
            }
            onNavigatePage={handleNavigatePage}
          />
        )}

        {activePage === 'home' && (
          <>
            <Hero />
            <About />
            <Menu
              cartItems={cartItems}
              onAddToCart={handleAddToCart}
              onUpdateQuantity={handleUpdateQuantity}
              onOpenCart={() => setIsCartOpen(true)}
            />
            <WhyChooseUs />
            <Gallery />
            <Reviews />
            <Location />
            <CTA />
          </>
        )}
      </main>

      <Footer
        onNavigateSection={handleNavigateSection}
        onNavigatePage={handleNavigatePage}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <button
        type="button"
        className={`back-to-top ${showBackToTop ? 'is-visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
      >
        <ArrowUp size={20} />
      </button>
    </>
  );
}
