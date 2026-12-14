import features from '../../content/features.json';
import { screenshot } from '../../lib/images.js';
import Section from '../layout/Section.jsx';
import Icon from '../ui/Icon.jsx';

export default function Features() {
  return (
    <Section id="features" title={features.heading} className="features">
      <p className="features__intro">{features.intro}</p>
      <ul className="feature-grid" role="list">
        {features.items.map((item) => {
          const capture = item.capture && screenshot(item.capture);
          return (
            <li id={item.id} key={item.id} className={`card feature-card${item.capture ? ' feature-card--major' : ''}`} tabIndex={-1}>
              <div className="feature-card__copy">
                <span className="icon-tile"><Icon name={item.icon} size={23} /></span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                {item.href && (
                  <a className="text-link" href={item.href}>
                    {item.linkLabel}<Icon name="arrow" size={16} />
                  </a>
                )}
              </div>
              {capture && (
                <div className={`feature-card__capture feature-card__capture--${item.capture}`}>
                  <img src={capture.src} srcSet={capture.srcSet} sizes="(min-width: 880px) 220px, 230px" width={capture.width} height={capture.height} loading="lazy" decoding="async" alt="" />
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
