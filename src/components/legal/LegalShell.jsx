import legalContent from '../../content/legal/_ui.json';
import Header from '../layout/Header.jsx';
import Footer from '../layout/Footer.jsx';
import SkipLink from '../layout/SkipLink.jsx';
import Container from '../layout/Container.jsx';
import { footerLegalLinks } from '../../lib/legal.js';

/** Shared frame for every legal page: skip link, header, readable-measure article, related links, footer. */
export default function LegalShell({ current, children }) {
  const related = footerLegalLinks.filter((entry) => entry.slug !== current);
  return (
    <>
      <SkipLink />
      <Header home={false} />
      <main id="main" tabIndex={-1}>
        <Container>
          <article className="legal">
            <a className="legal__back" href="/">
              {legalContent.backToHome}
            </a>
            {children}
            {related.length ? (
              <nav className="legal-related" aria-label={legalContent.relatedLabel}>
                <h2 className="legal-related__title">{legalContent.relatedHeading}</h2>
                <ul>
                  {related.map((entry) => (
                    <li key={entry.slug}>
                      <a href={entry.href}>{entry.title}</a>
                      <span className="legal-related__summary"> — {entry.summary}</span>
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
