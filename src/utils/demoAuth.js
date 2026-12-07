/**
 * Frontend-only Demo Authentication Helpers
 *
 * IMPORTANT: Stores ONLY non-sensitive demo profile fields (fullName, email, phone)
 * in browser localStorage. Passwords and authentication secrets are NEVER stored.
 */

const DEMO_PROFILES_KEY = 'teataste_demo_profiles_v1';
const DEMO_SESSION_KEY = 'teataste_demo_session_v1';

function safeParse(raw, fallback) {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function getDemoProfiles() {
  try {
    const data = safeParse(window.localStorage.getItem(DEMO_PROFILES_KEY), []);
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export function findDemoProfileByEmail(email) {
  const normalized = email.trim().toLowerCase();
  if (!normalized) return null;
  return (
    getDemoProfiles().find(
      (profile) => typeof profile.email === 'string' && profile.email.toLowerCase() === normalized
    ) || null
  );
}

/**
 * Persists only non-sensitive profile fields (explicitly omitting any password/secret).
 */
export function saveDemoProfile({ fullName, email, phone }) {
  const sanitizedProfile = {
    id: `demo-${Date.now()}`,
    fullName: fullName.trim(),
    email: email.trim().toLowerCase(),
    phone: phone.trim(),
    createdAt: new Date().toISOString(),
  };

  try {
    const existing = getDemoProfiles().filter(
      (item) => item.email.toLowerCase() !== sanitizedProfile.email
    );
    window.localStorage.setItem(
      DEMO_PROFILES_KEY,
      JSON.stringify([sanitizedProfile, ...existing])
    );
  } catch {
    // Ignore storage quota or privacy restrictions
  }

  return sanitizedProfile;
}

export function getDemoSession() {
  try {
    const session = safeParse(window.localStorage.getItem(DEMO_SESSION_KEY), null);
    if (!session || typeof session.email !== 'string' || typeof session.fullName !== 'string') {
      return null;
    }
    return {
      fullName: session.fullName,
      email: session.email,
      phone: session.phone || '',
      loggedInAt: session.loggedInAt || '',
      isDemo: true,
    };
  } catch {
    return null;
  }
}

export function saveDemoSession(profile) {
  const sanitizedSession = {
    fullName: profile.fullName.trim(),
    email: profile.email.trim().toLowerCase(),
    phone: (profile.phone || '').trim(),
    loggedInAt: new Date().toISOString(),
    isDemo: true,
  };

  try {
    window.localStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(sanitizedSession));
  } catch {
    // Ignore storage quota or privacy restrictions
  }

  return sanitizedSession;
}

export function clearDemoSession() {
  try {
    window.localStorage.removeItem(DEMO_SESSION_KEY);
  } catch {
    // Ignore storage restrictions
  }
}

export function getUserInitials(fullName = '') {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'TP';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}
