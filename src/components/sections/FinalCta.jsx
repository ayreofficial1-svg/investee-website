import cta from '../../content/cta.json';
import qrManifest from '../../content/store-qr.json';
import { storeLinks } from '../../lib/stores.js';
import useMobile from '../../lib/useMobile.js';
import Section from '../layout/Section.jsx';
import Icon from '../ui/Icon.jsx';
import Logo from '../ui/Logo.jsx';
import StoreBadges from '../ui/StoreBadges.jsx';

const qrImages = import.meta.glob('../../assets/qr/*.png', { eager: true, query: '?url', import: 'default' });

export default function FinalCta() {
  const mobile = useMobile();
  const codes = mobile ? [] : storeLinks.flatMap(({ store, url, isListing }) => {
    const image = qrImages[`../../assets/qr/${store}.png`];
    return isListing && qrManifest[store] === url && image ? [{ store, image }] : [];
  });

  return (
    <Section
      id="download"
      title={<>{cta.heading} <em>{cta.accent}</em></>}
      className="final-cta"
      layout="final-cta__grid"
    >
      <dl className="final-cta__message" id="access">
        {cta.plans.map(({ icon, includes, access }) => (
          <div key={icon}>
            <dt><Icon name={icon} size={22} />{includes}</dt>
            <dd>{access}</dd>
          </div>
        ))}
      </dl>
      <div className="final-cta__body">
        {!mobile && <span className="final-cta__mark"><Logo width={44} /></span>}
        <StoreBadges />
        <p>{cta.terms}</p>
        {codes.length ? (
          <div className="final-cta__codes">
            <p>{cta.qrLabel}</p>
            <div>
              {codes.map(({ store, image }) => (
                <figure key={store}>
                  <img src={image} alt={`QR code for Investee on ${cta.stores[store]}`} width="104" height="104" loading="lazy" />
                  <figcaption>{cta.stores[store]}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </Section>
  );
}
