import './style.css';
import type { PageKey } from './shared.ts';
import { renderLanding } from './landing.ts';
import {
  renderServicesPage,
  renderAboutPage,
  renderWhyUsPage,
  renderPricingPage,
  renderContactPage,
} from './pages.ts';
import { initInteractions } from './interactions.ts';

// Restore persisted Dark/Light preference across all pages
try {
  const saved = localStorage.getItem('cbc-theme');
  if (saved === 'light' || saved === 'dark') {
    document.documentElement.setAttribute('data-theme', saved);
  }
} catch {
  /* ignore storage restrictions */
}

const app = document.querySelector<HTMLDivElement>('#app');
const page = (document.body.dataset.page as PageKey | undefined) || 'home';

if (app) {
  switch (page) {
    case 'services':
      app.innerHTML = renderServicesPage();
      break;
    case 'about':
      app.innerHTML = renderAboutPage();
      break;
    case 'why-us':
      app.innerHTML = renderWhyUsPage();
      break;
    case 'pricing':
      app.innerHTML = renderPricingPage();
      break;
    case 'contact':
      app.innerHTML = renderContactPage();
      break;
    default:
      app.innerHTML = renderLanding();
      break;
  }
  initInteractions(page);
}
