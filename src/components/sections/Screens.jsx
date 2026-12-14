import screens from '../../content/screens.json';
import hero from '../../content/hero.json';
import { screenshot } from '../../lib/images.js';
import Section from '../layout/Section.jsx';
import DeviceFrame from '../ui/DeviceFrame.jsx';

export default function Screens() {
  const available = screens.items.flatMap((item) => {
    const image = screenshot(item.stem);
    return image ? [{ ...item, image: { ...image, alt: item.alt } }] : [];
  });

  if (!available.some(({ stem }) => stem !== hero.screenshot?.stem)) return null;

  return (
    <Section id="screens" title={screens.heading} variant="raised">
      <ul className="screens__list" role="list">
        {available.map((item) => (
          <li key={item.id} className="screens__item">
            <DeviceFrame
              image={item.image}
              sizes="(min-width: 1100px) 230px, (min-width: 540px) 200px, 70vw"
              caption={
                <>
                  <strong className="screens__title">{item.title}</strong>
                  <span>{item.caption}</span>
                </>
              }
            />
          </li>
        ))}
      </ul>
    </Section>
  );
}
