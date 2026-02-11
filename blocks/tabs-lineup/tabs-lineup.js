import { toClassName } from '../../scripts/aem.js';

const moveInstrumentation = () => {};

/**
 * Restructure a tab panel's flat paragraph of vehicles into a grid of cards.
 * Each vehicle in the source HTML is: <a><picture>...</picture></a> <strong><a>Name</a></strong> text <br><br>
 * This function splits them into individual card divs.
 */
function restructureVehicleGrid(panel) {
  const innerDiv = panel.querySelector(':scope > div');
  if (!innerDiv) return;

  const p = innerDiv.querySelector(':scope > p');
  if (!p) return;

  // Collect all child nodes of the paragraph
  const nodes = [...p.childNodes];
  const vehicles = [];
  let current = null;

  nodes.forEach((node) => {
    // Skip BR and whitespace-only text nodes between vehicles
    if (node.nodeName === 'BR') return;
    if (node.nodeType === 3 && !node.textContent.trim()) return;

    // A link containing a picture starts a new vehicle
    if (node.nodeName === 'A' && node.querySelector('picture')) {
      current = { imageLink: node, name: null, description: '' };
      vehicles.push(current);
      return;
    }

    if (!current) return;

    // STRONG with a link is the vehicle name
    if (node.nodeName === 'STRONG') {
      current.name = node;
      return;
    }

    // Text node is the description (category + price)
    if (node.nodeType === 3 && node.textContent.trim()) {
      current.description += node.textContent.trim();
    }
  });

  if (vehicles.length === 0) return;

  // Build grid container
  const grid = document.createElement('div');
  grid.className = 'tabs-lineup-grid';

  vehicles.forEach((v) => {
    const card = document.createElement('a');
    card.className = 'tabs-lineup-card';
    const link = v.imageLink.getAttribute('href') || '#';
    card.href = link;

    // Image
    const pic = v.imageLink.querySelector('picture');
    if (pic) card.append(pic);

    // Name
    if (v.name) {
      const nameDiv = document.createElement('div');
      nameDiv.className = 'tabs-lineup-card-name';
      const nameLink = v.name.querySelector('a');
      nameDiv.textContent = nameLink ? nameLink.textContent : v.name.textContent;
      card.append(nameDiv);
    }

    // Description
    if (v.description) {
      const descDiv = document.createElement('div');
      descDiv.className = 'tabs-lineup-card-desc';
      descDiv.textContent = v.description;
      card.append(descDiv);
    }

    grid.append(card);
  });

  // Replace the paragraph with the grid
  innerDiv.replaceChildren(grid);
}

export default async function decorate(block) {
  // build tablist
  const tablist = document.createElement('div');
  tablist.className = 'tabs-lineup-list';
  tablist.setAttribute('role', 'tablist');

  // decorate tabs and tabpanels
  const tabs = [...block.children].map((child) => child.firstElementChild);
  tabs.forEach((tab, i) => {
    const id = toClassName(tab.textContent);

    // decorate tabpanel
    const tabpanel = block.children[i];
    tabpanel.className = 'tabs-lineup-panel';
    tabpanel.id = `tabpanel-${id}`;
    tabpanel.setAttribute('aria-hidden', !!i);
    tabpanel.setAttribute('aria-labelledby', `tab-${id}`);
    tabpanel.setAttribute('role', 'tabpanel');

    // build tab button
    const button = document.createElement('button');
    button.className = 'tabs-lineup-tab';
    button.id = `tab-${id}`;

    moveInstrumentation(tab.parentElement, tabpanel.lastElementChild);
    button.innerHTML = tab.innerHTML;

    button.setAttribute('aria-controls', `tabpanel-${id}`);
    button.setAttribute('aria-selected', !i);
    button.setAttribute('role', 'tab');
    button.setAttribute('type', 'button');
    button.addEventListener('click', () => {
      block.querySelectorAll('[role=tabpanel]').forEach((panel) => {
        panel.setAttribute('aria-hidden', true);
      });
      tablist.querySelectorAll('button').forEach((btn) => {
        btn.setAttribute('aria-selected', false);
      });
      tabpanel.setAttribute('aria-hidden', false);
      button.setAttribute('aria-selected', true);
    });
    tablist.append(button);
    tab.remove();
    moveInstrumentation(button.querySelector('p'), null);
  });

  block.prepend(tablist);

  // Restructure vehicle panels into grids
  block.querySelectorAll('.tabs-lineup-panel').forEach(restructureVehicleGrid);
}
