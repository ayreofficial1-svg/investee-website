import { StrictMode, useLayoutEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { isComplete, legalIndex } from './lib/legal.js';
import { isMobile } from './lib/useMobile.js';
import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/components.css';

// One bundle serves every HTML page. The page is chosen by <div id="root" data-page="…" data-doc="…">.
// Each page type and each legal document is a separate lazy chunk, so the home page does not download
// legal text and legal pages do not download home sections.
const docLoaders = import.meta.glob('./content/legal/[!_]*.json', { import: 'default' });

const rootEl = document.getElementById('root');
const page = rootEl.dataset.page ?? 'home';
const slug = rootEl.dataset.doc;

// A menu fragment can outlive the scroll back to the top. Clear it before
// either the browser or the app preview can replay it on a phone refresh.
const refreshHome = page === 'home' && isMobile()
  && performance.getEntriesByType('navigation')[0]?.type === 'reload';
if (refreshHome) {
  if (window.location.hash) {
    history.replaceState(history.state, '', window.location.pathname + window.location.search);
  }

  // Prevent a late browser restore, then give Back and Forward their usual behavior.
  if (history.scrollRestoration === 'auto') {
    history.scrollRestoration = 'manual';
    window.addEventListener('pageshow', () => {
      requestAnimationFrame(() => { history.scrollRestoration = 'auto'; });
    }, { once: true });
  }
}

function PageRoot({ children }) {
  useLayoutEffect(() => {
    if (refreshHome) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    // Lazy content may arrive after the browser's initial fragment scroll.
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
  }, []);

  return children;
}

async function load() {
  if (page === 'legal') {
    const entry = legalIndex.find((item) => item.slug === slug);
    const loadDoc = docLoaders[`./content/legal/${slug}.json`];
    const styles = import('./styles/legal.css');
    if (!entry || !loadDoc || !isComplete(entry)) {
      const [{ LegalUnavailable }] = await Promise.all([
        import('./components/legal/LegalShell.jsx'),
        styles,
      ]);
      return <LegalUnavailable entry={entry ?? { title: 'Legal document' }} />;
    }

    const pageModule = slug === 'grievance'
      ? import('./components/legal/GrievancePage.jsx')
      : import('./components/legal/LegalPage.jsx');
    const [{ default: Page }, doc] = await Promise.all([
      pageModule,
      loadDoc(),
      styles,
    ]);
    return <Page doc={doc} />;
  }
  const [{ default: App }] = await Promise.all([import('./App.jsx'), import('./styles/sections.css')]);
  return <App />;
}

load().then((element) => {
  createRoot(rootEl).render(
    <StrictMode><PageRoot>{element}</PageRoot></StrictMode>,
  );
});
