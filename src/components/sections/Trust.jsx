import { useState } from 'react';
import trust from '../../content/trust.json';
import { isPublishedLegalHref } from '../../lib/legal.js';
import { raIdentityResolved } from '../../lib/ra.js';
import useMobile from '../../lib/useMobile.js';
import Section from '../layout/Section.jsx';
import Accordion from '../ui/Accordion.jsx';
import Icon from '../ui/Icon.jsx';
import AnalystDetails from './AnalystDetails.jsx';

const links = trust.links.filter(({ href }) => isPublishedLegalHref(href));

function RiskDetails({ mobile }) {
  return (
    <div className="trust__body">
      <ul className="trust__points">
        {trust.points.map((point) => <li key={point}>{point}</li>)}
      </ul>
      {!mobile && (
        <div className="trust__notice">
          <Icon name="shield" size={21} />
          <div>
            <h3>{trust.riskHeading}</h3>
            <p>{trust.riskNotice}</p>
          </div>
        </div>
      )}
      {trust.methodology ? <p className="trust__method">{trust.methodology}</p> : null}
      {!mobile && raIdentityResolved && (
        <div className="card trust__identity">
          <h3>{trust.raHeading}</h3>
          <AnalystDetails />
        </div>
      )}
      {links.length > 0 && (
        <ul className="trust__links">
          {links.map(({ href, label }) => (
            <li key={href}>
              <a className="text-link" href={href}>{label}<Icon name="arrow" size={16} /></a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Trust() {
  const mobile = useMobile();
  const [expanded, setExpanded] = useState(false);

  return (
    <Section id="trust" title={trust.heading} variant="raised" className="trust" layout={mobile ? '' : 'section__split'}>
      {mobile ? (
        <>
          <p className="trust__summary">
            <Icon name="shield" size={21} />
            <span><strong>{trust.riskHeading}.</strong> {trust.riskNotice}</span>
          </p>
          <Accordion
            question={expanded ? trust.less : trust.more}
            expanded={expanded}
            onToggle={() => setExpanded(!expanded)}
          >
            <RiskDetails mobile />
          </Accordion>
        </>
      ) : <RiskDetails />}
    </Section>
  );
}
