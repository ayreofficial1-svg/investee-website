import { useState } from 'react';
import data from '../../content/how-it-works.json';
import { screenshot } from '../../lib/images.js';
import useMobile from '../../lib/useMobile.js';
import Section from '../layout/Section.jsx';
import Button from '../ui/Button.jsx';
import DeviceFrame from '../ui/DeviceFrame.jsx';
import Icon from '../ui/Icon.jsx';
import Access from './Access.jsx';
import '../../styles/workflow-mobile.css';

const steps = data.steps.map((step) => ({
  ...step,
  image: screenshot(step.screenshot.stem),
}));

function StepPreview({ activeId, mobile = false }) {
  return (
    <div
      className={mobile ? 'step-guide__preview' : 'workflow__preview'}
      role="region"
      aria-label={data.previewLabel}
      id="workflow-preview"
    >
      {steps.map(({ id, title, image, screenshot: shot }) => image && (
        <div className="workflow__shot" key={id} aria-hidden={id !== activeId} inert={id !== activeId}>
          <DeviceFrame
            image={{ ...image, alt: shot.alt }}
            sizes={mobile ? '(min-width: 480px) 148px, 34vw' : '182px'}
            caption={shot.caption ?? (mobile ? undefined : title)}
          />
        </div>
      ))}
    </div>
  );
}

function MobileSteps({ active, select }) {
  const step = steps[active];
  const atEnd = active === steps.length - 1;
  return (
    <div className="step-guide">
      <ol className="step-guide__steps" role="list">
        {steps.map(({ id, shortTitle }, index) => (
          <li key={id}>
            <button
              type="button"
              aria-current={index === active ? 'step' : undefined}
              aria-controls="step-content"
              onClick={() => select(index)}
            >
              <span className="steps__number">{index + 1}</span>
              {shortTitle}
            </button>
          </li>
        ))}
      </ol>
      <div className="step-guide__content" id="step-content">
        <div aria-live="polite" aria-atomic="true">
          <div className="step-guide__copy" key={step.id}>
            <h3>{step.title}</h3>
            <p>{step.shortDescription || step.description}</p>
          </div>
        </div>
        <StepPreview activeId={step.id} mobile />
      </div>
      <div className="step-guide__actions">
        <Button
          variant="secondary"
          size="sm"
          aria-controls="step-content"
          aria-disabled={active === 0}
          onClick={() => active > 0 && select(active - 1)}
        >
          <Icon name="arrow" size={17} />{data.back}
        </Button>
        <Button size="sm" aria-controls="step-content" onClick={() => select(atEnd ? 0 : active + 1)}>
          {atEnd ? data.startOver : data.next}
          {!atEnd && <Icon name="arrow" size={17} />}
        </Button>
      </div>
    </div>
  );
}

function DesktopSteps({ active, select }) {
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
  const [active, setActive] = useState(0);
  const mobile = useMobile();
  const Steps = mobile ? MobileSteps : DesktopSteps;

  return (
    <Section id="how-it-works" title={data.heading} className="workflow">
      <p className="workflow__intro">{data.intro}</p>
      <Steps active={active} select={setActive} />
      <Access mobile={mobile} />
    </Section>
  );
}
