import site from '../../config/site.config.json';
import trust from '../../content/trust.json';
import { isConfigured } from '../../lib/configured.js';
import { isPublishedLegalHref } from '../../lib/legal.js';
import { raIdentityResolved } from '../../lib/ra.js';
import Section from '../layout/Section.jsx';
import Icon from '../ui/Icon.jsx';

export default function Trust() {
  const rows = Object.entries(trust.raLabels).filter(([key]) => isConfigured(site.ra?.[key]));
  const links = trust.links.filter(({ href }) => isPublishedLegalHref(href));

  return (
    <Section id="trust" title={trust.heading} variant="raised" className="trust" layout="section__split">
      <div className="trust__body">
        <ul className="trust__points">
          {trust.points.map((point) => <li key={point}>{point}</li>)}
        </ul>
        <div className="trust__notice">
          <Icon name="shield" size={21} />
          <div>
            <h3>{trust.riskHeading}</h3>
            <p>{trust.riskNotice}</p>
          </div>
        </div>
        {trust.methodology ? <p className="trust__method">{trust.methodology}</p> : null}
        {raIdentityResolved ? (
          <div className="card trust__identity">
            <h3>{trust.raHeading}</h3>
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
          </div>
        ) : null}
        {links.length ? (
          <ul className="trust__links">
            {links.map(({ href, label }) => (
              <li key={href}>
                <a className="text-link" href={href}>{label}<Icon name="arrow" size={16} /></a>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </Section>
  );
}
