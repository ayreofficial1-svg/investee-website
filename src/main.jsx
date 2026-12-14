import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/sections.css';

// One bundle serves every HTML page. The page is chosen by <div id="root" data-page="…">.
// Phase 5 adds the legal pages here.
const pages = {
  home: App,
};

const rootEl = document.getElementById('root');
const Page = pages[rootEl.dataset.page] ?? App;

createRoot(rootEl).render(
  <StrictMode>
    <Page />
  </StrictMode>,
);
