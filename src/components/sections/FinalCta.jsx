import cta from '../../content/cta.json';
import qrManifest from '../../content/store-qr.json';
import { storeLinks } from '../../lib/stores.js';
import Section from '../layout/Section.jsx';
import StoreBadges from '../ui/StoreBadges.jsx';

const qrImages = import.meta.glob('../../assets/qr/*.png', { eager: true, query: '?url', import: 'default' });

export default function FinalCta() {
  const codes = storeLinks.flatMap(({ store, url, isListing }) => {
    const image = qrImages[`../../assets/qr/${store}.png`];
    return isListing && qrManifest[store] === url && image ? [{ store, image }] : [];
  });

  return (
    <Section id="download" title={cta.heading} className="final-cta" layout="final-cta__grid">
      <div className="final-cta__message">
        <p className="final-cta__trial">{cta.trial}</p>
        <p>{cta.liveBody}</p>
      </div>
      <div className="final-cta__body">
        <StoreBadges />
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
