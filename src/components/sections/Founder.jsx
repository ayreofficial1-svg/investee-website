import { useState } from 'react';
import site from '../../config/site.config.json';
import founder from '../../content/founder.json';
import trust from '../../content/trust.json';
import { raIdentityResolved } from '../../lib/ra.js';
import Section from '../layout/Section.jsx';
import Icon from '../ui/Icon.jsx';
import Sheet from '../ui/Sheet.jsx';
import AnalystDetails from './AnalystDetails.jsx';

const registered = raIdentityResolved && site.ra.name.trim().toLowerCase() === founder.name.trim().toLowerCase();

function FounderBio() {
  return (
    <>
      {founder.bio ? <p className="founder__bio">{founder.bio}</p> : null}
      {founder.quote ? <blockquote className="founder__quote">{founder.quote}</blockquote> : null}
    </>
  );
}

export function AnalystCard() {
  const [open, setOpen] = useState(false);
  const name = raIdentityResolved ? site.ra.name.trim() : founder.name;
  const portrait = registered || !raIdentityResolved ? founder.portrait : null;
  const initials = name.split(/\s+/).slice(0, 2).map((word) => word[0]).join('');

  return (
    <div id="founder" className="card analyst-card">
      <span className="analyst-card__avatar" aria-hidden="true">
        {portrait ? <img src={portrait} alt="" width="48" height="48" loading="lazy" /> : initials}
      </span>
      <div>
        <h3 id="analyst-name">{name}</h3>
        {raIdentityResolved ? (
          <span className="analyst-card__badge"><Icon name="shield" size={16} />{founder.badge}</span>
        ) : (
          <span>{founder.shortRole}</span>
        )}
      </div>
      <button
        className="text-link"
        type="button"
        aria-haspopup="dialog"
        aria-describedby="analyst-name"
        onClick={() => setOpen(true)}
      >
        {founder.details}
      </button>
      {open && (
        <Sheet
          title={raIdentityResolved ? trust.raHeading : founder.heading}
          closeLabel={founder.close}
          onClose={() => setOpen(false)}
        >
          {raIdentityResolved && <div className="trust__identity"><AnalystDetails /></div>}
          {raIdentityResolved && <h3 className="analyst-card__founder">{founder.heading}</h3>}
          <FounderBio />
        </Sheet>
      )}
    </div>
  );
}

export default function Founder() {
  return (
    <Section id="founder" title={founder.heading} className="founder" layout="section__split">
      <div className="card founder__profile">
        <span className="founder__portrait">
          {founder.portrait ? (
            <img src={founder.portrait} alt="" width="100" height="100" loading="lazy" />
          ) : (
            <Icon name="profile-silhouette" size={48} />
          )}
        </span>
        <div className="founder__info">
          <h3>{founder.name}</h3>
          <p className="founder__role">{registered ? founder.roleRegistered : founder.role}</p>
          <FounderBio />
        </div>
      </div>
    </Section>
  );
}
