import screens from '../../content/screens.json';
import { screenshot } from '../../lib/images.js';
import Section from '../layout/Section.jsx';
import DeviceFrame from '../ui/DeviceFrame.jsx';

export default function Screens() {
  return (
    <Section id="screens" title={screens.heading} variant="raised">
      <div className="screens__scroller" role="region" aria-label={screens.regionLabel} tabIndex={0}>
        <ul className="screens__list">
          {screens.items.map((item) => {
            const shot = screenshot(item.stem);
            return (
              <li key={item.id} className="screens__item">
                <DeviceFrame
                  image={shot ? { ...shot, alt: item.alt } : null}
                  caption={
                    <>
                      <strong className="screens__title">{item.title}</strong>
                      <span className="screens__caption">{item.caption}</span>
                    </>
                  }
                />
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
