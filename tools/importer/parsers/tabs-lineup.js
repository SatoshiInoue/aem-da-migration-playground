/* eslint-disable */
/* global WebImporter */

/**
 * Parser for tabs-lineup block
 *
 * Source: https://www.mazda.co.jp/
 * Base Block: tabs
 *
 * Block Structure (from markdown):
 * - Row 1: Block name header ("Tabs-Lineup")
 * - Row 2-N: One row per tab, col1 = tab label, col2 = tab content
 *
 * Source HTML Pattern:
 * <div class="FeatureCategories">
 *   <div class="FeatureCategories__filter">
 *     <div class="FeatureCategoryContainer__title">乗用車</div>
 *     <div class="FeatureCategoryContainer__title">軽自動車</div>
 *     ...
 *   </div>
 *   <div id="menu-nav-passenger-car">
 *     <div class="FeatureCategoryContainer__content__item">
 *       <div class="Promo"><a href="/cars/cx-3/">...</a></div>
 *     </div>
 *   </div>
 * </div>
 *
 * Generated: 2026-02-09
 */
export default function parse(element, { document }) {
  const cells = [];

  // Extract tab labels - Found: .FeatureCategoryContainer__title
  const tabLabels = element.querySelectorAll('.FeatureCategoryContainer__title');

  // Extract vehicle items from first tab (active) - Found: .FeatureCategoryContainer__content__item
  const vehicleItems = element.querySelectorAll('.FeatureCategoryContainer__content__item');

  tabLabels.forEach((label, index) => {
    const tabLabel = label.textContent.trim();
    const row = [];
    row.push(tabLabel);

    if (index === 0 && vehicleItems.length > 0) {
      // First tab: build vehicle grid content
      const contentParts = [];

      vehicleItems.forEach((item, itemIndex) => {
        // Extract link - Found: a.Promo__link
        const link = item.querySelector('a.Promo__link');
        // Extract image - Found: img.Promo__image-pc
        const image = item.querySelector('img.Promo__image-pc') ||
                      item.querySelector('.Promo__image__block img');
        // Extract vehicle name - Found: .Promo__wysiwyg-pc h6.mazda-type-medium
        const name = item.querySelector('.Promo__wysiwyg-pc h6') ||
                     item.querySelector('h6');
        // Extract category - Found: .Promo__wysiwyg-pc p.font-color-gray (first)
        const categoryAndPrice = item.querySelectorAll('.Promo__wysiwyg-pc p.font-color-gray');
        const category = categoryAndPrice[0];
        const price = categoryAndPrice[1];

        if (link && image && name) {
          // Build linked image
          const linkedImg = document.createElement('a');
          linkedImg.href = link.href;
          const img = document.createElement('img');
          img.src = image.src;
          img.alt = name.textContent.trim();
          linkedImg.appendChild(img);
          contentParts.push(linkedImg);

          // Build bold name link
          const boldLink = document.createElement('strong');
          const nameLink = document.createElement('a');
          nameLink.href = link.href;
          nameLink.textContent = name.textContent.trim();
          boldLink.appendChild(nameLink);
          contentParts.push(boldLink);

          // Add category and price text
          const textParts = [];
          if (category) textParts.push(category.textContent.trim());
          if (price) textParts.push(price.textContent.trim());
          if (textParts.length > 0) {
            contentParts.push(document.createTextNode(' ' + textParts.join(' ')));
          }

          // Add separator between vehicles (except last)
          if (itemIndex < vehicleItems.length - 1) {
            contentParts.push(document.createElement('br'));
            contentParts.push(document.createElement('br'));
          }
        }
      });

      row.push(contentParts);
    } else {
      // Other tabs: simple text with link
      const tabText = document.createTextNode(
        tabLabel + 'のラインナップはこちらをご覧ください。'
      );
      row.push([tabText]);
    }

    cells.push(row);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'Tabs-Lineup', cells });
  element.replaceWith(block);
}
