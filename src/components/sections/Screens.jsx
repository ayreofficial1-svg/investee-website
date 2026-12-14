import preview from '../../content/screens.json';
import hero from '../../content/hero.json';
import { screenshot } from '../../lib/images.js';
import Section from '../layout/Section.jsx';
import DeviceFrame from '../ui/DeviceFrame.jsx';

export default function Screens() {
  const items = preview.items.map((item) => {
    for (const { stem, alt, caption } of item.captures) {
      const image = stem === hero.screenshot?.stem ? null : screenshot(stem);
      if (image) return { ...item, image: { ...image, alt, caption } };
    }
    return item;
  });
  const hasImages = items.some(({ image }) => image);

  return (
    <Section id="screens" title={preview.heading} variant="raised" className="screens">
      <div className={`screens__list${hasImages ? '' : ' screens__list--text'}`}>
        {items.map(({ id, title, description, details, note, image }) => (
          <article
            key={id}
            className={`screens__item${image ? ' screens__item--illustrated' : ''}`}
            aria-labelledby={`${id}-title`}
          >
            <div className="screens__copy">
              <h3 id={`${id}-title`} className="screens__title">{title}</h3>
              <p>{description}</p>
              <dl className="screens__details">
                {details.map(({ label, description: meaning }) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{meaning}</dd>
                  </div>
                ))}
              </dl>
              {note && <p className="screens__note">{note}</p>}
            </div>
            {image && (
              <div className="screens__visual">
                <DeviceFrame
                  image={image}
                  sizes="(min-width: 880px) 266px, min(68vw, 234px)"
                  caption={image.caption}
                />
              </div>
            )}
          </article>
        ))}
      </div>
    </Section>
  );
}
