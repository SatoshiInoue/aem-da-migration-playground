/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards-news block
 *
 * Source: https://www.mazda.co.jp/
 * Base Block: cards
 *
 * Block Structure (from markdown):
 * - Row 1: Block name header ("Cards-News")
 * - Row 2-N: One row per card, col1 = image, col2 = bold title link + date
 *
 * Source HTML Pattern:
 * <div class="Notification">
 *   <div class="Notification__area">
 *     <ul class="Notification__area__items">
 *       <div class="slick-slide:not(.slick-cloned)">
 *         <li>
 *           <div class="Notification__area__container">
 *             <a class="Notification__area__link" href="/cars/...">
 *               <div class="Notification__area__image-wrapper">
 *                 <img class="Notification__area__image" src="...">
 *               </div>
 *               <p class="Notification__area__text-pc">Title text</p>
 *               <p class="Notification__area__date">2026.01.30</p>
 *             </a>
 *           </div>
 *         </li>
 *       </div>
 *     </ul>
 *   </div>
 * </div>
 *
 * Generated: 2026-02-09
 */
export default function parse(element, { document }) {
  const cells = [];

  // Find non-cloned slides containing news/award items
  // Found in DOM: .slick-slide:not(.slick-cloned) li .Notification__area__container
  const items = element.querySelectorAll('.slick-slide:not(.slick-cloned) .Notification__area__container');

  items.forEach((item) => {
    // Extract link - Found: a.Notification__area__link
    const link = item.querySelector('a.Notification__area__link');
    if (!link) return;

    // Extract image - Found: img.Notification__area__image
    const image = item.querySelector('img.Notification__area__image');

    // Extract title - Found: p.Notification__area__text-pc
    const title = item.querySelector('p.Notification__area__text-pc') ||
                  item.querySelector('p.Notification__area__text-mb');

    // Extract date - Found: p.Notification__area__date
    const date = item.querySelector('p.Notification__area__date');

    // Build col1: image
    const col1 = [];
    if (image) {
      const img = document.createElement('img');
      img.src = image.src;
      img.alt = title ? title.textContent.trim().substring(0, 50) : '';
      col1.push(img);
    }

    // Build col2: bold title link + date
    const col2 = [];
    if (title) {
      const boldLink = document.createElement('strong');
      const a = document.createElement('a');
      a.href = link.href;
      a.textContent = title.textContent.trim();
      boldLink.appendChild(a);
      col2.push(boldLink);
    }
    if (date) {
      col2.push(document.createTextNode(' ' + date.textContent.trim()));
    }

    if (col1.length > 0 || col2.length > 0) {
      cells.push([col1, col2]);
    }
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'Cards-News', cells });
  element.replaceWith(block);
}
