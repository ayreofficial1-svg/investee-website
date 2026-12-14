import site from '../../config/site.config.json';
import layout from '../../content/layout.json';
import footer from '../../content/footer.json';
import Logo from '../ui/Logo.jsx';
import StoreBadges from '../ui/StoreBadges.jsx';
import NeedsFlag, { hasNeeds } from '../ui/NeedsFlag.jsx';
import Container from './Container.jsx';

// Shell version (Phase 2). Registration line, contact and legal links are added in Phases 4-5.
export default function Footer() {
  const year = new Date().getFullYear();
  const legalName = site.publisher.legalName;
  const owner = hasNeeds(legalName) ? (
    import.meta.env.DEV ? <NeedsFlag value={legalName} /> : site.name
  ) : (
    legalName
  );

  return (
    <footer className="site-footer">
      <Container>
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <a className="brand" href="#top" aria-label={layout.homeLabel}>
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
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="site-footer__legal">
          <p>{footer.notice}</p>
          <p>{footer.sebiDisclaimer}</p>
          <p className="site-footer__copy">
            © {year} {owner}
          </p>
        </div>
      </Container>
    </footer>
  );
}
