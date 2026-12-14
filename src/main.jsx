import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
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

async function load() {
  if (page === 'legal') {
    const loadDoc = docLoaders[`./content/legal/${slug}.json`];
    const [{ default: Legal }, { default: Grievance }, doc] = await Promise.all([
      import('./components/legal/LegalPage.jsx'),
      import('./components/legal/GrievancePage.jsx'),
      loadDoc(),
    ]);
    await import('./styles/legal.css');
    const Page = slug === 'grievance' ? Grievance : Legal;
    return <Page doc={doc} />;
  }
  const { default: App } = await import('./App.jsx');
  await import('./styles/sections.css');
  return <App />;
}

load().then((element) => {
  createRoot(rootEl).render(<StrictMode>{element}</StrictMode>);
});
