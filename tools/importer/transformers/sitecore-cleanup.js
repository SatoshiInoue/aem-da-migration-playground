/* eslint-disable */
/* global WebImporter */

/**
 * Transformer for Sitecore website cleanup
 * Purpose: Remove non-content elements and fix HTML issues common across Sitecore pages
 * Applies to: www.sitecore.com (all templates/locales)
 * Generated: 2026-02-09
 *
 * SELECTORS EXTRACTED FROM:
 * - Captured DOM during migration workflow (Wayback Machine snapshot)
 * - Cloudflare challenge page elements observed during scraping
 * - Sitecore site structure analysis
 */

const TransformHook = {
  beforeTransform: 'beforeTransform',
  afterTransform: 'afterTransform',
};

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.beforeTransform) {
    // Remove Cloudflare challenge elements (observed during scraping)
    // Cloudflare blocks direct access with "Just a moment..." page
    WebImporter.DOMUtils.remove(element, [
      '#challenge-running',
      '#challenge-stage',
      '#cf-chl-widget-6uhhi_response',
      '.main-wrapper .loading-verifying',
      '.core-msg',
    ]);

    // Remove cookie consent and privacy banners
    // Sitecore uses OneTrust for cookie management
    WebImporter.DOMUtils.remove(element, [
      '#onetrust-consent-sdk',
      '#onetrust-banner-sdk',
      '[class*="cookie-banner"]',
      '[class*="cookie-consent"]',
    ]);

    // Remove navigation and footer (handled separately)
    WebImporter.DOMUtils.remove(element, [
      'header',
      'nav',
      'footer',
      '.site-header',
      '.site-footer',
      '.global-nav',
    ]);

    // Remove chat widgets and marketing overlays
    WebImporter.DOMUtils.remove(element, [
      '#drift-widget',
      '[class*="chat-widget"]',
      '[class*="popup"]',
      '.modal-backdrop',
    ]);

    // Re-enable scrolling if blocked by overlays
    if (element.style && element.style.overflow === 'hidden') {
      element.setAttribute('style', 'overflow: scroll;');
    }
  }

  if (hookName === TransformHook.afterTransform) {
    // Remove tracking and analytics elements
    WebImporter.DOMUtils.remove(element, [
      'script',
      'noscript',
      'iframe',
      'link[rel="preload"]',
      'link[rel="prefetch"]',
    ]);

    // Clean up tracking attributes
    const allElements = element.querySelectorAll('*');
    allElements.forEach((el) => {
      el.removeAttribute('onclick');
      el.removeAttribute('data-track');
      el.removeAttribute('data-analytics');
      el.removeAttribute('data-gtm');
    });
  }
}
