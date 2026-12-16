import features from '../../content/features.json';
import { screenshot } from '../../lib/images.js';
import useMobile from '../../lib/useMobile.js';
import Section from '../layout/Section.jsx';
import Icon from '../ui/Icon.jsx';
import About from './About.jsx';

const hasSettings = Boolean(screenshot('settings') || screenshot('profile'));

function FeatureIndex() {
  return (
    <Section id="features" title={features.mobileHeading} className="features">
      <p className="features__intro">{features.mobileIntro}</p>
      <ul className="feature-index" role="list">
        {features.items.map((item) => {
          const href = item.href || (hasSettings ? item.mobileHref : undefined);
          return (
            <li id={item.id} key={item.id}>
              <a href={href}>
                <span className="icon-tile"><Icon name={item.icon} size={22} /></span>
                <span className="feature-index__copy">
                  <strong>{item.title}</strong>
                  {item.preview || item.mobilePreview}
                </span>
                {href && <Icon name="arrow" size={18} />}
              </a>
            </li>
          );
        })}
      </ul>
      <About />
    </Section>
  );
}

export default function Features() {
  const mobile = useMobile();
  if (mobile) return <FeatureIndex />;

  return (
    <Section id="features" title={features.heading} className="features">
      <div className="features__intro">
        <p>{features.intro}</p>
        <About />
      </div>
      <ul className="feature-grid" role="list">
        {features.items.map((item) => (
          <li id={item.id} key={item.id} className="card feature-card" tabIndex={-1}>
            <span className="icon-tile"><Icon name={item.icon} size={22} /></span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            {item.href && (
              <a className="text-link" href={item.href}>
                {item.linkLabel}<Icon name="arrow" size={16} />
              </a>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
