import site from '../../config/site.config.json';
import founder from '../../content/founder.json';
import { raIdentityResolved } from '../../lib/ra.js';
import Section from '../layout/Section.jsx';
import Icon from '../ui/Icon.jsx';

export default function Founder() {
  const registered = raIdentityResolved && site.ra.name.trim().toLowerCase() === founder.name.trim().toLowerCase();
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
          {founder.bio ? <p className="founder__bio">{founder.bio}</p> : null}
          {founder.quote ? <blockquote className="founder__quote">{founder.quote}</blockquote> : null}
        </div>
      </div>
    </Section>
  );
}
