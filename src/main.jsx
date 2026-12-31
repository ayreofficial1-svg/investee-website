import { StrictMode, useLayoutEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { isComplete, legalIndex } from './lib/legal.js';
import { isReload, rememberPosition, restorePosition } from './lib/scrollPosition.js';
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

function PageRoot({ children }) {
  useLayoutEffect(() => {
    const stopRemembering = rememberPosition();
    const stopRestoring = isReload ? restorePosition() : undefined;

    // Only a new visit should follow a fragment left in the address bar.
    if (!isReload) {
      const id = window.location.hash.slice(1);
      if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
    }

    return () => {
      stopRemembering();
      stopRestoring?.();
    };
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
