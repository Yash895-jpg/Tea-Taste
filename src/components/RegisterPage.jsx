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
  Phone,
  ShieldAlert,
  User,
} from 'lucide-react';
import masalaChaiImg from '../assets/images/masala-chai.jpg';
import { CAFE_INFO } from '../data/cafeInfo';
import { saveDemoProfile } from '../utils/demoAuth';

export default function RegisterPage({
  prefillEmail = '',
  onDemoRegister,
  onNavigatePage,
}) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: prefillEmail,
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState(null);

  const validate = () => {
    const nextErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const digitsOnly = formData.phone.replace(/\D/g, '');

    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!formData.email.trim() || !emailPattern.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!formData.password || formData.password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.';
    }
    if (formData.confirmPassword !== formData.password) {
      nextErrors.confirmPassword = 'Passwords do not match.';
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
        message: 'Please review and correct the highlighted fields below.',
      });
      return;
    }

    setErrors({});

    // Only non-sensitive profile data is saved to localStorage — passwords are never persisted
    const savedProfile = saveDemoProfile({
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
    });

    setFormData((prev) => ({ ...prev, password: '', confirmPassword: '' }));
    setFeedback({
      type: 'success',
      message: `Demo profile created for ${savedProfile.fullName}! Only non-sensitive details (name, email, phone) were saved locally. Redirecting...`,
    });

    window.setTimeout(() => {
      onDemoRegister(savedProfile);
    }, 750);
  };

  return (
    <section className="auth-page" aria-labelledby="register-heading">
      <div className="container auth-shell">
        <div className="auth-visual">
          <img
            src={masalaChaiImg}
            alt="Artisan Indian Masala Chai with spices at Tea Post"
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
                {CAFE_INFO.brandName} · Tea Taste Demo
              </span>
              <h2 className="auth-visual__title">Join Our South Bopal Chai Community.</h2>
              <p className="auth-visual__desc">
                Create a frontend demo profile to preview personalized greeting, navbar profile
                menu, and quick tray interactions.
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

          <h1 id="register-heading" className="auth-card__title">
            Create Demo Profile
          </h1>
          <p className="auth-card__subtitle">
            Register locally to preview your profile dropdown and demo session.
          </p>

          <div className="auth-demo-notice" role="note">
            <ShieldAlert size={18} aria-hidden="true" />
            <div>
              <strong>Frontend Demo Notice:</strong> Authentication is simulated in your browser and
              is not a secure account system. Only your name, email, and phone number are stored in{' '}
              <code>localStorage</code>; passwords are never saved.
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
              <p style={{ margin: 0 }}>{feedback.message}</p>
            </div>
          )}

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <div className="form-field">
              <label htmlFor="register-name">Full Name</label>
              <div className="input-with-icon">
                <User size={17} className="input-with-icon__left" aria-hidden="true" />
                <input
                  id="register-name"
                  type="text"
                  autoComplete="name"
                  className={`form-control form-control--icon-left ${
                    errors.fullName ? 'has-error' : ''
                  }`}
                  placeholder="Aarav Patel"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  aria-invalid={Boolean(errors.fullName)}
                />
              </div>
              {errors.fullName && <span className="form-error">{errors.fullName}</span>}
            </div>

            <div className="auth-form-row">
              <div className="form-field">
                <label htmlFor="register-email">Email Address</label>
                <div className="input-with-icon">
                  <Mail size={17} className="input-with-icon__left" aria-hidden="true" />
                  <input
                    id="register-email"
                    type="email"
                    autoComplete="email"
                    className={`form-control form-control--icon-left ${
                      errors.email ? 'has-error' : ''
                    }`}
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    aria-invalid={Boolean(errors.email)}
                  />
                </div>
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="register-phone">Phone Number</label>
                <div className="input-with-icon">
                  <Phone size={17} className="input-with-icon__left" aria-hidden="true" />
                  <input
                    id="register-phone"
                    type="tel"
                    autoComplete="tel"
                    className={`form-control form-control--icon-left ${
                      errors.phone ? 'has-error' : ''
                    }`}
                    placeholder="+91 98XXX XXXXX"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    aria-invalid={Boolean(errors.phone)}
                  />
                </div>
                {errors.phone && <span className="form-error">{errors.phone}</span>}
              </div>
            </div>

            <div className="auth-form-row">
              <div className="form-field">
                <label htmlFor="register-password">Password (Not Saved)</label>
                <div className="input-with-icon">
                  <Lock size={17} className="input-with-icon__left" aria-hidden="true" />
                  <input
                    id="register-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    className={`form-control form-control--icon-both ${
                      errors.password ? 'has-error' : ''
                    }`}
                    placeholder="Min. 6 characters"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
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

              <div className="form-field">
                <label htmlFor="register-confirm-password">Confirm Password</label>
                <div className="input-with-icon">
                  <Lock size={17} className="input-with-icon__left" aria-hidden="true" />
                  <input
                    id="register-confirm-password"
                    type={showConfirmPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    className={`form-control form-control--icon-both ${
                      errors.confirmPassword ? 'has-error' : ''
                    }`}
                    placeholder="Re-enter password"
                    value={formData.confirmPassword}
                    onChange={(e) =>
                      setFormData({ ...formData, confirmPassword: e.target.value })
                    }
                    aria-invalid={Boolean(errors.confirmPassword)}
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    aria-label={
                      showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'
                    }
                    aria-pressed={showConfirmPassword}
                  >
                    {showConfirmPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <span className="form-error">{errors.confirmPassword}</span>
                )}
              </div>
            </div>

            <button type="submit" className="btn btn--primary" style={{ width: '100%' }}>
              Create Demo Account
            </button>
          </form>

          <p className="auth-switch">
            Already created a demo profile?{' '}
            <button
              type="button"
              className="auth-switch__link"
              onClick={() => onNavigatePage('login', formData.email.trim())}
            >
              Sign In
            </button>
          </p>
        </div>
      </div>
    </section>
  );
}
