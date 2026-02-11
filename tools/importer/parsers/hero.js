/* eslint-disable */
/* global WebImporter */

/**
 * Parser for hero block
 *
 * Source: https://www.sitecore.com/ja-jp
 * Base Block: hero
 * Variant Name: Hero
 *
 * Block Structure (from block library example):
 * - Row 1: Block name header ("Hero")
 * - Row 2: Background image (optional)
 * - Row 3: Content (heading, subheading, CTAs)
 *
 * Source HTML Pattern (Sitecore homepage):
 * Hero section contains:
 *   - H1 heading ("これが SitecoreAI")
 *   - Tagline paragraph ("ひとつのプラットフォーム。無限の可能性。")
 *   - CTA link ("SitecoreAI について")
 *   - Optional background video/image
 *
 * Generated: 2026-02-09
 */
export default function parse(element, { document }) {
  // Extract heading - Sitecore hero uses h1
  const heading = element.querySelector('h1')
    || element.querySelector('h2')
    || element.querySelector('[class*="title"]')
    || element.querySelector('[class*="heading"]');

  // Extract description/tagline
  const description = element.querySelector('p')
    || element.querySelector('[class*="subtitle"]')
    || element.querySelector('[class*="description"]');

  // Extract CTA links
  const ctaLinks = Array.from(
    element.querySelectorAll('a[href]:not([class*="nav"]):not([class*="logo"])'),
  );

  // Check for background image
  const bgImage = element.querySelector('img[class*="background"]')
    || element.querySelector('img[class*="hero"]')
    || element.querySelector('picture img');

  // Build cells array matching Hero block markdown structure
  const cells = [
    ['Hero'],
  ];

  // Row: Background image (optional)
  if (bgImage) {
    cells.push([bgImage.cloneNode(true)]);
  }

  // Row: Content (heading + description + CTAs in single cell)
  const contentCell = document.createElement('div');

  if (heading) {
    contentCell.appendChild(heading.cloneNode(true));
  }

  if (description) {
    contentCell.appendChild(description.cloneNode(true));
  }

  ctaLinks.forEach((cta) => {
    contentCell.appendChild(cta.cloneNode(true));
  });

  cells.push([contentCell]);

  // Create block table using WebImporter utility
  const block = WebImporter.DOMUtils.createTable(cells, document);

  // Replace original element with structured block table
  element.replaceWith(block);
}
