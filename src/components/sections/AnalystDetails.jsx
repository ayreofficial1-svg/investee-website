import site from '../../config/site.config.json';
import trust from '../../content/trust.json';
import { isConfigured } from '../../lib/configured.js';

// The desktop risk section and mobile analyst sheet share the same disclosures.
export default function AnalystDetails() {
  const rows = Object.entries(trust.raLabels).filter(([key]) => isConfigured(site.ra?.[key]));

  return (
    <>
      <dl className="ra-details">
        {rows.map(([key, label]) => (
          <div key={key}>
            <dt>{label}</dt>
            <dd>
              {key === 'email' ? <a href={`mailto:${site.ra[key]}`}>{site.ra[key]}</a> : site.ra[key]}
            </dd>
          </div>
        ))}
      </dl>
      <p>{trust.sebiDisclaimer}</p>
    </>
  );
}
