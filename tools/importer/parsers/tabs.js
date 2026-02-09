/* eslint-disable */
/* global WebImporter */

/**
 * Parser for tabs block
 *
 * Source: https://www.sitecore.com/ja-jp
 * Base Block: tabs
 * Variant Name: Tabs
 *
 * Block Structure (from block library example):
 * - Row 1: Block name header ("Tabs")
 * - Row 2-N: Each tab as a row with 2 columns [tab label | tab content]
 *   - Column 1: Tab label text
 *   - Column 2: Tab panel content (heading, description, image)
 *
 * Source HTML Pattern (Sitecore):
 * Tabbed section with 3 tabs:
 * 1. "揺るぎないビジョン" - 25 years with global brands + image
 * 2. "比類のないコミュニティ" - Vibrant innovator network + image
 * 3. "大規模組織レベルのセキュリティ" - Enterprise security + image
 *
 * Each tab contains:
 *   - Tab button/label text
 *   - Panel with H3 heading, description paragraph, and image
 *
 * Generated: 2026-02-09
 */
export default function parse(element, { document }) {
  // Find tab triggers/buttons
  const tabButtons = element.querySelectorAll('[role="tab"]')
    || element.querySelectorAll('[class*="tab-button"]')
    || element.querySelectorAll('[class*="tab-trigger"]');

  // Find tab panels
  const tabPanels = element.querySelectorAll('[role="tabpanel"]')
    || element.querySelectorAll('[class*="tab-panel"]')
    || element.querySelectorAll('[class*="tab-content"]');

  // Fallback: If no role-based tabs, try to find tab-like structure
  let buttons = Array.from(tabButtons);
  let panels = Array.from(tabPanels);

  // Alternative: tab structure with button/link list + content sections
  if (buttons.length === 0) {
    buttons = Array.from(
      element.querySelectorAll('.tabs-nav button, .tabs-nav a, [class*="tab-list"] button'),
    );
  }

  if (panels.length === 0) {
    panels = Array.from(
      element.querySelectorAll('.tabs-content > div, [class*="tab-panels"] > div'),
    );
  }

  // Build cells array for Tabs block
  const cells = [
    ['Tabs'],
  ];

  // Match buttons to panels
  const tabCount = Math.min(buttons.length, panels.length);

  for (let i = 0; i < tabCount; i++) {
    const button = buttons[i];
    const panel = panels[i];

    // Extract tab label
    const tabLabel = button.textContent.trim();

    // Extract panel content
    const panelContent = document.createElement('div');

    // Get heading from panel
    const heading = panel.querySelector('h2, h3, h4');
    if (heading) {
      panelContent.appendChild(heading.cloneNode(true));
    }

    // Get description paragraphs
    const descriptions = panel.querySelectorAll('p');
    descriptions.forEach((desc) => {
      panelContent.appendChild(desc.cloneNode(true));
    });

    // Get image from panel
    const img = panel.querySelector('img');
    if (img) {
      panelContent.appendChild(img.cloneNode(true));
    }

    // Add row: [tab label | tab panel content]
    cells.push([tabLabel, panelContent]);
  }

  // If no structured tabs found, try to parse from unstructured content
  if (tabCount === 0) {
    const allDivs = element.querySelectorAll(':scope > div');
    allDivs.forEach((div) => {
      const label = div.querySelector('h3, h4, strong');
      const content = div.querySelector('p, div');
      if (label && content) {
        const panelContent = document.createElement('div');
        panelContent.appendChild(content.cloneNode(true));
        const img = div.querySelector('img');
        if (img) {
          panelContent.appendChild(img.cloneNode(true));
        }
        cells.push([label.textContent.trim(), panelContent]);
      }
    });
  }

  // Only create block if we found tabs
  if (cells.length > 1) {
    const block = WebImporter.DOMUtils.createTable(cells, document);
    element.replaceWith(block);
  }
}
