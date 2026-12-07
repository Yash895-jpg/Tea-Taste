import { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Coffee,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import heroChaiImg from '../assets/images/hero-chai.jpg';
import { CAFE_INFO } from '../data/cafeInfo';
import { findDemoProfileByEmail } from '../utils/demoAuth';

export default function LoginPage({
  prefillEmail = '',
  onDemoLogin,
  onNavigatePage,
}) {
  const [email, setEmail] = useState(prefillEmail);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState(null);

  const validate = () => {
    const nextErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim() || !emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!password || password.length < 6) {
      nextErrors.password = 'Please enter a password of at least 6 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setFeedback({
        type: 'error',
        message: 'Please fix the highlighted fields before continuing.',
      });
      return;
    }

    setErrors({});
    const existingProfile = findDemoProfileByEmail(email);

    if (!existingProfile) {
      setFeedback({
        type: 'warning',
        message:
          'No saved demo profile was found for this email in localStorage. You can register a demo profile or continue with a quick guest preview below.',
      });
      return;
    }

    // Never store or pass the password — only non-sensitive profile data is used
    setFeedback({
      type: 'success',
      message: `Signed into frontend demo session as ${existingProfile.fullName}. Redirecting...`,
    });

    setPassword('');
    window.setTimeout(() => {
      onDemoLogin(existingProfile);
    }, 650);
  };

  const handleQuickGuestDemo = () => {
    const cleanEmail =
      email.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
        ? email.trim().toLowerCase()
        : 'guest@teataste-demo.local';

    const guestProfile = {
      fullName: 'Tea Taste Demo Guest',
      email: cleanEmail,
      phone: '+91 91673 21082',
    };

    setErrors({});
    setPassword('');
    setFeedback({
      type: 'success',
      message: 'Signed in with Demo Guest preview profile. Redirecting...',
    });

    window.setTimeout(() => {
      onDemoLogin(guestProfile);
    }, 550);
  };

  return (
    <section className="auth-page" aria-labelledby="login-heading">
      <div className="container auth-shell">
        <div className="auth-visual">
          <img
            src={heroChaiImg}
            alt="Steaming Indian Masala Chai cups at Tea Post"
            className="auth-visual__img"
          />
          <div className="auth-visual__overlay" />
          <div className="auth-visual__content">
            <button
              type="button"
              className="auth-back-pill"
              onClick={() => onNavigatePage('home')}
            >
              <ArrowLeft size={16} />
              <span>Back to Café Home</span>
            </button>

            <div>
              <span className="eyebrow" style={{ color: '#E8D5B7' }}>
                {CAFE_INFO.brandName} · Tea Taste Member Preview
              </span>
              <h2 className="auth-visual__title">Welcome Back to Your Warm Chai Corner.</h2>
              <p className="auth-visual__desc">
                Preview your local demo profile, save your chai tray across visits, and explore
                Aarohi Galleria&apos;s freshly brewed menu.
              </p>
            </div>
          </div>
        </div>

        <div className="auth-card">
          <div className="auth-card__top">
            <div className="auth-brand-badge">
              <Coffee size={18} />
              <span>Tea Post · Tea Taste</span>
            </div>
            <span className="demo-pill">Frontend Demo</span>
          </div>

          <h1 id="login-heading" className="auth-card__title">
            Demo Sign In
          </h1>
          <p className="auth-card__subtitle">
            Sign in with a demo profile saved in this browser&apos;s localStorage.
          </p>

          <div className="auth-demo-notice" role="note">
            <ShieldAlert size={18} aria-hidden="true" />
            <div>
              <strong>Frontend Demo Notice:</strong> This is not real secure account authentication.
              Only non-sensitive profile details (name, email, phone) are stored in browser{' '}
              <code>localStorage</code>. Passwords are never saved or transmitted.
            </div>
          </div>

          {feedback && (
            <div
              className={`auth-feedback auth-feedback--${feedback.type}`}
              role="status"
              aria-live="polite"
            >
              {feedback.type === 'success' ? (
                <CheckCircle2 size={18} aria-hidden="true" />
              ) : (
                <AlertCircle size={18} aria-hidden="true" />
              )}
              <div style={{ flex: 1 }}>
                <p style={{ margin: 0 }}>{feedback.message}</p>
                {feedback.type === 'warning' && (
                  <div className="auth-feedback__actions">
                    <button
                      type="button"
                      className="btn btn--primary btn--sm"
                      onClick={() => onNavigatePage('register', email.trim())}
                    >
                      Register Demo Account
                    </button>
                    <button
                      type="button"
                      className="btn btn--outline btn--sm"
                      onClick={handleQuickGuestDemo}
                    >
                      <Sparkles size={15} />
                      <span>Quick Demo Guest</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <div className="form-field">
              <label htmlFor="login-email">Email Address</label>
              <div className="input-with-icon">
                <Mail size={17} className="input-with-icon__left" aria-hidden="true" />
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  className={`form-control form-control--icon-left ${
                    errors.email ? 'has-error' : ''
                  }`}
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                />
              </div>
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="login-password">Password (Demo Validation Only)</label>
              <div className="input-with-icon">
                <Lock size={17} className="input-with-icon__left" aria-hidden="true" />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  className={`form-control form-control--icon-both ${
                    errors.password ? 'has-error' : ''
                  }`}
                  placeholder="Enter at least 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  aria-invalid={Boolean(errors.password)}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
              {errors.password && <span className="form-error">{errors.password}</span>}
            </div>

            <button type="submit" className="btn btn--primary" style={{ width: '100%' }}>
              Sign In to Demo Profile
            </button>
          </form>

          <div className="auth-card__divider">
            <span>or</span>
          </div>

          <button
            type="button"
            className="btn btn--outline"
            style={{ width: '100%' }}
            onClick={handleQuickGuestDemo}
          >
            <Sparkles size={16} />
            <span>Continue as Quick Demo Guest</span>
          </button>

          <p className="auth-switch">
            New to Tea Post demo?{' '}
            <button
              type="button"
              className="auth-switch__link"
              onClick={() => onNavigatePage('register', email.trim())}
            >
              Create a Demo Profile
            </button>
          </p>
        </div>
      </div>
    </section>
  );
}
