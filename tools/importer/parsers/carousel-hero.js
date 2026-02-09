/* eslint-disable */
/* global WebImporter */

/**
 * Parser for carousel-hero block
 *
 * Source: https://www.mazda.co.jp/
 * Base Block: carousel
 *
 * Block Structure (from markdown):
 * - Row 1: Block name header ("Carousel-Hero")
 * - Row 2-N: One row per slide, each with linked image
 *
 * Source HTML Pattern:
 * <section class="HeroCarousel">
 *   <div class="slick-track">
 *     <div class="slick-slide">
 *       <article class="HeroImage__article">
 *         <section class="HeroImage">
 *           <div class="HeroImage__figure">
 *             <div class="HeroImage__figure__img-pc"><img src="..."></div>
 *           </div>
 *           <a class="HeroImage__imageLink" href="/brand/">
 *         </section>
 *       </article>
 *     </div>
 *   </div>
 * </section>
 *
 * Generated: 2026-02-09
 */
export default function parse(element, { document }) {
  const cells = [];

  // Extract slides - Found in DOM: .slick-slide (excluding .slick-cloned duplicates)
  const slides = element.querySelectorAll('.slick-slide:not(.slick-cloned)');

  slides.forEach((slide) => {
    // Extract PC image - Found: .HeroImage__figure__img-pc img
    const pcImage = slide.querySelector('.HeroImage__figure__img-pc img') ||
                    slide.querySelector('.HeroImage__figure img');

    // Extract slide link - Found: a.HeroImage__imageLink
    const link = slide.querySelector('a.HeroImage__imageLink') ||
                 slide.querySelector('a[href]');

    if (pcImage && link) {
      // Create linked image: wrap image in anchor
      const anchor = document.createElement('a');
      anchor.href = link.href;
      const img = document.createElement('img');
      img.src = pcImage.src;
      img.alt = pcImage.alt || '';
      anchor.appendChild(img);
      cells.push([anchor]);
    } else if (pcImage) {
      cells.push([pcImage]);
    }
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'Carousel-Hero', cells });
  element.replaceWith(block);
}
