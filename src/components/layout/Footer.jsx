import site from '../../config/site.config.json';
import layout from '../../content/layout.json';
import footer from '../../content/footer.json';
import { raIdentityResolved, showValue } from '../../lib/ra.js';
import { footerLegalLinks } from '../../lib/legal.js';
import Logo from '../ui/Logo.jsx';
import StoreBadges from '../ui/StoreBadges.jsx';
import NeedsFlag, { hasNeeds } from '../ui/NeedsFlag.jsx';
import Container from './Container.jsx';

/**
 * home=false on other pages: in-page anchors and the brand link point back to the home page.
 * Legal links come from lib/legal.js: in production only pages with no unresolved values are linked.
 */
export default function Footer({ home = true }) {
  const base = home ? '' : '/';
  const year = new Date().getFullYear();
  const legalName = site.publisher.legalName;
  const owner = hasNeeds(legalName) ? (
    import.meta.env.DEV ? <NeedsFlag value={legalName} /> : site.name
  ) : (
    legalName
  );

  const registrationLine = footer.registrationLine
    .replace('{name}', site.ra.name)
    .replace('{number}', site.ra.registrationNumber)
    .replace('{validity}', site.ra.registrationValidity);
  const showRegistration = raIdentityResolved || import.meta.env.DEV;
  const email = site.contact.supportEmail;

  return (
    <footer className="site-footer">
      <Container>
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <a className="brand" href={home ? '#top' : '/'} aria-label={layout.homeLabel}>
              <Logo width={48} />
              <span className="brand__name">{site.name}</span>
            </a>
            <StoreBadges size="compact" />
          </div>
          <nav aria-label={layout.footerNavLabel}>
            <h2 className="site-footer__heading">{footer.navHeading}</h2>
            <ul className="site-footer__links">
              {layout.nav.map((item) => (
                <li key={item.href}>
                  <a href={`${base}${item.href}`}>{item.label}</a>
                </li>
              ))}
              {showValue(email) ? (
                <li>
                  {hasNeeds(email) ? (
                    <NeedsFlag value={email} />
                  ) : (
                    <a href={`mailto:${email}`}>
                      {footer.contactLabel}: {email}
                    </a>
                  )}
                </li>
              ) : null}
            </ul>
          </nav>
          {footerLegalLinks.length ? (
            <nav aria-label={footer.legalNavLabel}>
              <h2 className="site-footer__heading">{footer.legalHeading}</h2>
              <ul className="site-footer__links">
                {footerLegalLinks.map((entry) => (
                  <li key={entry.slug}>
                    <a href={entry.href}>{entry.title}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
        </div>
        <div className="site-footer__legal">
          <p>{footer.notice}</p>
          {showRegistration ? <p>{registrationLine}</p> : null}
          <p>{footer.sebiDisclaimer}</p>
          <p className="site-footer__copy">
            © {year} {owner}
          </p>
        </div>
      </Container>
    </footer>
  );
}
