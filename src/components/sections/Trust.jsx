import site from '../../config/site.config.json';
import trust from '../../content/trust.json';
import { showRaDetails, showValue } from '../../lib/ra.js';
import Section from '../layout/Section.jsx';
import Icon from '../ui/Icon.jsx';
import NeedsFlag, { hasNeeds } from '../ui/NeedsFlag.jsx';

const RA_KEYS = [
  'name',
  'registrationNumber',
  'registrationValidity',
  'raasbEnlistment',
  'nismCertification',
  'address',
  'email',
  'phone',
];

function RaValue({ field, value }) {
  if (field === 'email' && !hasNeeds(value)) return <a href={`mailto:${value}`}>{value}</a>;
  return <NeedsFlag value={value} />;
}

export default function Trust() {
  const rows = RA_KEYS.filter((k) => showValue(site.ra[k]));

  return (
    <Section id="trust" title={trust.heading} variant="raised">
      <p className="trust__intro">{trust.intro}</p>

      <div className="trust__grid">
        <div className="card trust__card">
          <h3>{trust.doesNotDoHeading}</h3>
          <ul className="trust__list">
            {trust.doesNotDo.map((text) => (
              <li key={text}>
                <Icon name="close" size={20} className="trust__icon" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>

        {showRaDetails ? (
          <div className="card trust__card">
            <h3>{trust.raHeading}</h3>
            <dl className="ra-details">
              {rows.map((k) => (
                <div key={k} className="ra-details__row">
                  <dt>{trust.raLabels[k]}</dt>
                  <dd>
                    <RaValue field={k} value={site.ra[k]} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ) : null}
      </div>

      <p className="callout">{trust.sebiDisclaimer}</p>

      {trust.methodology ? <p className="trust__method">{trust.methodology}</p> : null}

      <ul className="trust__links">
        <li>
          {trust.grievance.text} <a href={trust.grievance.href}>{trust.grievance.linkLabel}</a>
        </li>
        <li>
          {trust.risk.text} <a href={trust.risk.href}>{trust.risk.linkLabel}</a>
        </li>
      </ul>
    </Section>
  );
}
