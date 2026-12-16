import site from '../../config/site.config.json';
import layout from '../../content/layout.json';
import footer from '../../content/footer.json';
import { isConfigured } from '../../lib/configured.js';
import { raIdentityResolved } from '../../lib/ra.js';
import { footerLegalLinks } from '../../lib/legal.js';
import useMobile from '../../lib/useMobile.js';
import Icon from '../ui/Icon.jsx';
import Logo from '../ui/Logo.jsx';
import StoreBadges from '../ui/StoreBadges.jsx';
import Container from './Container.jsx';

export default function Footer({ home = true }) {
  const mobile = useMobile();
  const base = home ? '' : '/';
  const { contact, publisher, ra } = site;
  const owner = isConfigured(publisher.legalName) ? publisher.legalName : site.name;
  const hasSupport = isConfigured(contact.supportEmail);
  const registrationLine = raIdentityResolved
    ? footer.registrationLine
      .replace('{name}', () => ra.name)
      .replace('{number}', () => ra.registrationNumber)
      .replace('{validity}', () => ra.registrationValidity)
    : null;

  return (
    <footer className="site-footer">
      <Container>
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <a className="brand" href={home ? '#top' : '/'} aria-label={layout.homeLabel}>
              <Logo width={34} />
              <span className="brand__name">{site.name}</span>
            </a>
            {!mobile && <p>{footer.description}</p>}
            {!mobile && !home && <StoreBadges size="compact" />}
          </div>
          {!mobile && (
            <nav className="site-footer__explore" aria-label={layout.footerNavLabel}>
              <h2 className="site-footer__heading">{footer.navHeading}</h2>
              <ul className="site-footer__links">
                {layout.nav.concat(layout.research).map((item) => (
                  <li key={item.href}>
                    <a href={`${base}${item.href}`}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
          {footerLegalLinks.length ? (
            <nav aria-label={footer.legalHeading}>
              {!mobile && <h2 className="site-footer__heading">{footer.legalHeading}</h2>}
              <ul className="site-footer__links">
                {footerLegalLinks.map((entry) => (
                  <li key={entry.slug}>
                    <a href={entry.href}>{entry.title}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
          <div className="site-footer__contact">
            {hasSupport ? (
              <>
                {!mobile && <h2 className="site-footer__heading">{footer.contactHeading}</h2>}
                <a className="site-footer__email" href={`mailto:${contact.supportEmail}`}>
                  <Icon name="mail" size={17} />{footer.contactLabel}
                </a>
              </>
            ) : null}
            <a className="site-footer__back" href={home ? '#top' : '#main'}>
              {footer.backToTop}<Icon name="arrow" size={16} />
            </a>
          </div>
        </div>
        <div className="site-footer__legal">
          <div>
            <p>{footer.notice}</p>
            {registrationLine ? <p>{registrationLine}</p> : null}
            {raIdentityResolved ? <p>{footer.sebiDisclaimer}</p> : null}
          </div>
          <p className="site-footer__copy">© {new Date().getFullYear()} {owner}</p>
        </div>
      </Container>
    </footer>
  );
}
