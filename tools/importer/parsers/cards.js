/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards block
 *
 * Source: https://www.sitecore.com/ja-jp
 * Base Block: cards
 * Variant Name: Cards
 *
 * Block Structure (from block library example):
 * - Row 1: Block name header ("Cards")
 * - Row 2-N: Each card as a row with 2 columns [image | text content]
 *   - Column 1: Card image
 *   - Column 2: Card title (bold link) + description text
 *
 * Source HTML Pattern (Sitecore):
 * Multiple card instances on the page:
 * 1. Customer case study cards (8 cards with logos + descriptions)
 * 2. Product feature cards (6 cards with icons + descriptions)
 * 3. Testimonial cards (3 cards with photos + person info)
 *
 * Generated: 2026-02-09
 */
export default function parse(element, { document }) {
  // Find card items - look for common Sitecore card patterns
  const cardItems = element.querySelectorAll('[class*="card-item"]')
    || element.querySelectorAll('[class*="card"]');

  // Fallback: try direct child divs or list items
  let cards = cardItems.length > 0
    ? Array.from(cardItems)
    : Array.from(element.querySelectorAll(':scope > div, :scope > li, :scope > article'));

  // If still no cards found, try nested containers
  if (cards.length === 0) {
    const container = element.querySelector('[class*="grid"]')
      || element.querySelector('[class*="list"]')
      || element.querySelector('[class*="container"]');
    if (container) {
      cards = Array.from(container.querySelectorAll(':scope > div, :scope > li, :scope > article'));
    }
  }

  // Build cells array for Cards block
  const cells = [
    ['Cards'],
  ];

  cards.forEach((card) => {
    // Extract card image
    const img = card.querySelector('img');

    // Extract card title - look for heading or bold link
    const title = card.querySelector('h2, h3, h4')
      || card.querySelector('a strong, strong a')
      || card.querySelector('[class*="title"]');

    // Extract card description
    const descriptionEls = card.querySelectorAll('p');
    const descriptions = Array.from(descriptionEls).filter(
      (p) => !title || !title.contains(p),
    );

    // Extract card link
    const link = card.querySelector('a[href]');

    // Build text content cell
    const textCell = document.createElement('div');

    if (title) {
      const titleEl = title.cloneNode(true);
      // Wrap in bold if it's a link
      if (link && !titleEl.querySelector('a')) {
        const a = document.createElement('a');
        a.href = link.href;
        a.innerHTML = `<strong>${titleEl.textContent.trim()}</strong>`;
        textCell.appendChild(a);
      } else {
        textCell.appendChild(titleEl);
      }
    }

    descriptions.forEach((desc) => {
      textCell.appendChild(desc.cloneNode(true));
    });

    // Build row: [image | text content]
    const imageCell = img ? img.cloneNode(true) : '';
    cells.push([imageCell, textCell]);
  });

  // Only create block if we found cards
  if (cells.length > 1) {
    const block = WebImporter.DOMUtils.createTable(cells, document);
    element.replaceWith(block);
  }
}
