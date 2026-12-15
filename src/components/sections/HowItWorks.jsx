import { useState } from 'react';
import data from '../../content/how-it-works.json';
import { screenshot } from '../../lib/images.js';
import Section from '../layout/Section.jsx';
import DeviceFrame from '../ui/DeviceFrame.jsx';
import Icon from '../ui/Icon.jsx';
import Access from './Access.jsx';

const steps = data.steps.map((step) => ({
  ...step,
  image: screenshot(step.screenshot.stem),
}));

export default function HowItWorks() {
  const [activeId, setActiveId] = useState(steps[0].id);

  return (
    <Section id="how-it-works" title={data.heading} className="workflow">
      <p className="workflow__intro">{data.intro}</p>
      <div className="workflow__body">
        <ol className="steps" role="list">
          {steps.map((step, index) => (
            <li key={step.id} className="steps__item">
              <button
                type="button"
                className="steps__select"
                aria-pressed={step.id === activeId}
                aria-controls="workflow-preview"
                onClick={() => setActiveId(step.id)}
              >
                <span className="steps__number" aria-hidden="true">{index + 1}</span>
                <span className="steps__copy">
                  <strong>{step.title}</strong>
                  <span>{step.description}</span>
                </span>
                <Icon name="arrow" size={16} />
              </button>
            </li>
          ))}
        </ol>
        <div id="workflow-preview" className="workflow__preview" role="region" aria-label={data.previewLabel}>
          {steps.map(({ id, title, image, screenshot: shot }) => image && (
            <div className="workflow__shot" key={id} aria-hidden={id !== activeId} inert={id !== activeId}>
              <DeviceFrame
                image={{ ...image, alt: shot.alt }}
                sizes="(min-width: 740px) 182px, 108px"
                caption={shot.caption ?? title}
              />
            </div>
          ))}
        </div>
      </div>
      <Access />
    </Section>
  );
}
