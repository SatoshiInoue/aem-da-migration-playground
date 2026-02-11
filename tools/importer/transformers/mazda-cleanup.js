/* eslint-disable */
/* global WebImporter */

/**
 * Transformer for Mazda Japan website cleanup
 * Purpose: Remove non-content elements, fix HTML issues
 * Applies to: www.mazda.co.jp (all templates)
 * Generated: 2026-02-09
 *
 * SELECTORS EXTRACTED FROM: Captured DOM during migration of https://www.mazda.co.jp/
 */

const TransformHook = {
  beforeTransform: 'beforeTransform',
  afterTransform: 'afterTransform'
};

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.beforeTransform) {
    // Remove header navigation - Found in captured DOM: <header class="HomePage__header">
    WebImporter.DOMUtils.remove(element, [
      'header.HomePage__header',
      '.Header'
    ]);

    // Remove global navigation - Found: <nav class="GlobalNavigation">
    WebImporter.DOMUtils.remove(element, [
      'nav.GlobalNavigation'
    ]);

    // Remove footer - Found: <footer class="HomePage__footer">
    WebImporter.DOMUtils.remove(element, [
      'footer',
      '.Footer'
    ]);

    // Remove sticky CTA bar - Found: <div class="FixedCta">
    WebImporter.DOMUtils.remove(element, [
      '.FixedCta'
    ]);

    // Remove CLUB MAZDA login widget - Found: <div class="MyMazda">
    WebImporter.DOMUtils.remove(element, [
      '.MyMazda'
    ]);

    // Remove carousel controls and pagers (handled by block JS)
    // Found: <div class="HeroCarousel__controls">, <div class="HeroCarousel__pager__wrap">
    WebImporter.DOMUtils.remove(element, [
      '.HeroCarousel__controls',
      '.HeroCarousel__pager__wrap',
      '.HeroCarousel__mask',
      '.slick-arrow'
    ]);

    // Remove scroll buttons - Found: <button class="HeroImage__btn__scroll">
    WebImporter.DOMUtils.remove(element, [
      '.HeroImage__btn__scroll'
    ]);

    // Remove spacer paragraphs - Found: <p class="margin-top-40">&nbsp;</p>
    const spacers = element.querySelectorAll('p[class*="margin-top"], p[class*="margin-bottom"]');
    for (const spacer of spacers) {
      if (spacer.textContent.trim() === '' || spacer.textContent.trim() === '\u00a0 \u00a0') {
        spacer.remove();
      }
    }

    // Remove duplicate mobile content - Found: .Promo__wysiwyg-mb, .Notification__area__text-mb, .Notification__heading-mb
    WebImporter.DOMUtils.remove(element, [
      '.Promo__wysiwyg-mb',
      '.Notification__area__text-mb',
      '.Notification__heading-mb',
      '.HeroImage__figure__img-mb',
      '.HeroImage__heading__mbDescription'
    ]);

    // Remove cloned slick slides (duplicates for infinite scroll)
    // Found: <div class="slick-slide slick-cloned">
    WebImporter.DOMUtils.remove(element, [
      '.slick-cloned'
    ]);
  }

  if (hookName === TransformHook.afterTransform) {
    // Remove remaining standard non-content elements
    WebImporter.DOMUtils.remove(element, [
      'iframe',
      'link',
      'noscript'
    ]);
  }
}
