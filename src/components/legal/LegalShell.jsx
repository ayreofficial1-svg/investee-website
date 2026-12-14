import { useEffect } from 'react';
import ui from '../../content/legal/_ui.json';
import Header from '../layout/Header.jsx';
import Footer from '../layout/Footer.jsx';
import SkipLink from '../layout/SkipLink.jsx';
import Container from '../layout/Container.jsx';
import Icon from '../ui/Icon.jsx';
import { footerLegalLinks, resolveTokens } from '../../lib/legal.js';

export default function LegalShell({ doc, children }) {
  const related = footerLegalLinks.filter((entry) => entry.slug !== doc.slug);
  const lastUpdated = doc.showLastUpdated && resolveTokens('{{legal.lastUpdated}}');

  useEffect(() => {
    // The document is loaded asynchronously, so its heading may have missed the initial hash scroll.
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <>
      <SkipLink />
      <Header home={false} />
      <main id="main" tabIndex={-1}>
        <Container>
          <article className="legal" aria-labelledby="legal-title">
            <a className="legal__back" href="/">
              <Icon name="arrow" size={18} />
              {ui.backToHome}
            </a>
            <header className="legal__header">
              <h1 id="legal-title" className="legal__title">{doc.title}</h1>
              {lastUpdated ? <p className="legal__updated">{ui.lastUpdatedLabel} {lastUpdated}</p> : null}
              {doc.intro ? <p className="legal__intro">{resolveTokens(doc.intro)}</p> : null}
            </header>
            {children}
            {related.length ? (
              <nav className="legal-related" aria-label={ui.relatedLabel}>
                <h2 className="legal-related__title">{ui.relatedHeading}</h2>
                <ul className="legal-related__list">
                  {related.map((entry) => (
                    <li key={entry.slug}>
                      <a className="legal-related__link" href={entry.href}>
                        <span>
                          <span className="legal-related__name">{entry.title}</span>
                          <span className="legal-related__summary">{entry.summary}</span>
                        </span>
                        <Icon name="arrow" size={18} />
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ) : null}
          </article>
        </Container>
      </main>
      <Footer home={false} />
    </>
  );
}

export function LegalUnavailable({ entry }) {
  return (
    <LegalShell doc={entry}>
      <p className="legal__notice">{ui.unavailable}</p>
    </LegalShell>
  );
}
