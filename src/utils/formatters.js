/**
 * Formats an optional numeric INR price or returns an honest placeholder label
 * when verified store pricing has not been configured in menuData.js.
 */
export function formatMenuPrice(price, fallbackLabel = 'Price at Café') {
  if (typeof price === 'number' && !Number.isNaN(price) && price > 0) {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  }
  return fallbackLabel;
}

/**
 * Smoothly scrolls to a section by DOM id while accounting for sticky navbar height.
 */
export function scrollToSection(sectionId) {
  const el = document.getElementById(sectionId);
  if (!el) return;
  const headerOffset = 82;
  const elementPosition = el.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({
    top: Math.max(0, elementPosition - headerOffset),
    behavior: 'smooth',
  });
}
