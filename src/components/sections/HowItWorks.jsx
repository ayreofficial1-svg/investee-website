import { useState } from 'react';
import data from '../../content/how-it-works.json';
import { screenshot } from '../../lib/images.js';
import Section from '../layout/Section.jsx';
import DeviceFrame from '../ui/DeviceFrame.jsx';
import Icon from '../ui/Icon.jsx';
import Access from './Access.jsx';

export default function HowItWorks() {
  const [activeId, setActiveId] = useState('home');
  const active = data.steps.find(({ id }) => id === activeId) ?? data.steps[0];
  const capture = active.screenshot && screenshot(active.screenshot.stem);

  return (
    <Section id="how-it-works" title={data.heading} className="workflow">
      <p className="workflow__intro">{data.intro}</p>
      <div className="workflow__body">
        <ol className="steps" role="list">
          {data.steps.map((step, index) => (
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
          {capture ? (
            <DeviceFrame
              key={active.id}
              image={{ ...capture, alt: active.screenshot.alt }}
              sizes="(min-width: 820px) 174px, 164px"
              caption={active.screenshot.caption}
            />
          ) : (
            <div key={active.id} className="workflow__step-preview">
              <span className="workflow__step-icon"><Icon name={active.icon} size={32} /></span>
              <p>{active.title}</p>
            </div>
          )}
        </div>
      </div>
      <Access />
    </Section>
  );
}
