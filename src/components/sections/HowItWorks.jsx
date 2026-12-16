import { useState } from 'react';
import data from '../../content/how-it-works.json';
import { screenshot } from '../../lib/images.js';
import useMobile from '../../lib/useMobile.js';
import Section from '../layout/Section.jsx';
import DeviceFrame from '../ui/DeviceFrame.jsx';
import Icon from '../ui/Icon.jsx';
import '../../styles/workflow-mobile.css';

const steps = data.steps.map((step) => ({
  ...step,
  image: screenshot(step.screenshot.stem),
}));

function StepPreview({ activeId }) {
  return (
    <div
      className="workflow__preview"
      role="region"
      aria-label={data.previewLabel}
      id="workflow-preview"
    >
      {steps.map(({ id, title, image, screenshot: shot }) => image && (
        <div className="workflow__shot" key={id} aria-hidden={id !== activeId} inert={id !== activeId}>
          <DeviceFrame
            image={{ ...image, alt: shot.alt }}
            sizes="182px"
            caption={shot.caption ?? title}
          />
        </div>
      ))}
    </div>
  );
}

function MobileSteps() {
  return (
    <ol className="quick-steps" role="list">
      {data.mobileSteps.map(({ icon, label }) => (
        <li key={icon}>
          <span><Icon name={icon} size={21} /></span>
          {label}
        </li>
      ))}
    </ol>
  );
}

function DesktopSteps() {
  const [active, select] = useState(0);
  return (
    <div className="workflow__body">
      <ol className="steps" role="list">
        {steps.map((step, index) => (
          <li key={step.id} className="steps__item">
            <button
              type="button"
              className="steps__select"
              aria-pressed={index === active}
              aria-controls="workflow-preview"
              onClick={() => select(index)}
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
      <StepPreview activeId={steps[active].id} />
    </div>
  );
}

export default function HowItWorks() {
  const mobile = useMobile();
  if (mobile) {
    return (
      <Section id="how-it-works" title={data.heading} variant="raised">
        <MobileSteps />
      </Section>
    );
  }
  return (
    <Section id="how-it-works" title={data.heading} className="workflow">
      <p className="workflow__intro">{data.intro}</p>
      <DesktopSteps />
    </Section>
  );
}
