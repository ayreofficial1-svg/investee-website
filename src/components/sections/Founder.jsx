import founder from '../../content/founder.json';
import Section from '../layout/Section.jsx';
import Icon from '../ui/Icon.jsx';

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
        <div>
          <h3>{founder.name}</h3>
          <p className="founder__role">{founder.role}</p>
          {founder.bio ? <p className="founder__bio">{founder.bio}</p> : null}
          {founder.quote ? <blockquote className="founder__quote">{founder.quote}</blockquote> : null}
        </div>
      </div>
    </Section>
  );
}
