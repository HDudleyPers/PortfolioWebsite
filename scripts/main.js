import { navigation } from './navigation.js';

// Resolve relative to this file so navigation works from all page folders,
// localhost, and a repository subpath such as /PortfolioWebsite/.
const siteRoot = new URL('../', import.meta.url);
const currentPath = new URL(window.location.href).pathname;
const homePath = new URL('index.html', siteRoot).pathname;
const normalizedPath = currentPath === siteRoot.pathname ? homePath : currentPath;

for (const menu of document.querySelectorAll('[data-site-navigation]')) {
  const items = navigation.map(({ label, path }) => {
    const item = document.createElement('li');
    const link = document.createElement('a');
    const destination = new URL(path, siteRoot);
    link.href = destination.href;
    link.textContent = label;
    if (destination.pathname === normalizedPath) {
      link.setAttribute('aria-current', 'page');
    }
    item.append(link);
    return item;
  });
  menu.replaceChildren(...items);
}

// Other shared browser behavior belongs below or in imported helpers.
