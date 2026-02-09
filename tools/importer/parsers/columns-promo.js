/* eslint-disable */
/* global WebImporter */

/**
 * Parser for columns-promo block
 *
 * Source: https://www.mazda.co.jp/
 * Base Block: columns
 *
 * Block Structure (from markdown):
 * - Row 1: Block name header ("Columns-Promo")
 * - Row 2: Two columns, each with linked image + heading + description
 *
 * Source HTML Pattern:
 * <div class="TwoColumnLayout size__gutter">
 *   <div class="TwoColumnLayout__container">
 *     <div class="TwoColumnLayout__column TwoColumnLayout__firstContent">
 *       <div class="Wysiwyg"><h3>カンタン見積り</h3></div>
 *       <div class="Promo">
 *         <a class="Promo__link" href="/purchase/estimate/">
 *           <div class="Promo__image__block"><img src="..." class="Promo__image-pc"></div>
 *           <div class="Promo__text__block">...</div>
 *         </a>
 *       </div>
 *     </div>
 *     <div class="TwoColumnLayout__column TwoColumnLayout__secondContent">...</div>
 *   </div>
 * </div>
 *
 * Generated: 2026-02-09
 */
export default function parse(element, { document }) {
  const cells = [];

  // Find columns - Found in DOM: .TwoColumnLayout__column
  const columns = element.querySelectorAll('.TwoColumnLayout__column');
  const row = [];

  columns.forEach((col) => {
    const cellContent = [];

    // Extract heading - Found: .Wysiwyg h3 (e.g., "カンタン見積り")
    const heading = col.querySelector('.Wysiwyg h3') ||
                    col.querySelector('h3');

    // Extract promo link - Found: a.Promo__link
    const promoLink = col.querySelector('a.Promo__link');

    // Extract PC image - Found: img.Promo__image-pc
    const image = col.querySelector('img.Promo__image-pc') ||
                  col.querySelector('.Promo__image__block img');

    // Extract description text - Found: .Promo__wysiwyg-pc (remaining after mobile removed)
    const descEl = col.querySelector('.Promo__wysiwyg-pc h6') ||
                   col.querySelector('.Promo__wysiwyg-pc p') ||
                   col.querySelector('.Promo__text__block');

    // Build cell: linked image + bold heading link + description text
    if (image && promoLink) {
      const linkedImg = document.createElement('a');
      linkedImg.href = promoLink.href;
      const img = document.createElement('img');
      img.src = image.src;
      img.alt = heading ? heading.textContent.trim() : '';
      linkedImg.appendChild(img);
      cellContent.push(linkedImg);
    }

    if (heading && promoLink) {
      const boldLink = document.createElement('strong');
      const a = document.createElement('a');
      a.href = promoLink.href;
      a.textContent = heading.textContent.trim();
      boldLink.appendChild(a);
      cellContent.push(boldLink);
    }

    if (descEl) {
      const desc = document.createTextNode(' ' + descEl.textContent.trim());
      cellContent.push(desc);
    }

    row.push(cellContent);
  });

  if (row.length > 0) {
    cells.push(row);
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'Columns-Promo', cells });
  element.replaceWith(block);
}
