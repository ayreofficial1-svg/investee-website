import { useEffect, useRef, useState } from 'react';
import preview from '../../content/screens.json';
import { screenshot } from '../../lib/images.js';
import Section from '../layout/Section.jsx';
import DeviceFrame from '../ui/DeviceFrame.jsx';
import PriceLevelsDemo from '../ui/PriceLevelsDemo.jsx';
import '../../styles/research.css';

const HOME = 'recommendation-preview';
const REPORTS = 'weekly-report-preview';

function findImage(captures) {
  for (const { stem, alt, caption } of captures) {
    const image = screenshot(stem);
    if (image) return { ...image, alt, caption };
  }
  return null;
}

export default function Screens() {
  const items = preview.items.map((item) => ({ ...item, image: findImage(item.captures) }))
    .filter(({ optional, image }) => !optional || image);
  const [active, setActive] = useState(HOME);
  const [playing, setPlaying] = useState(false);
  const previewTimer = useRef(null);
  const anchors = items.map(({ id }) => id).join(' ');

  function stopPreview() {
    window.clearTimeout(previewTimer.current);
    previewTimer.current = null;
    setPlaying(false);
  }

  useEffect(() => () => window.clearTimeout(previewTimer.current), []);

  useEffect(() => {
    let frame;
    function followLink() {
      const id = window.location.hash.slice(1);
      if (!anchors.split(' ').includes(id)) return;

      window.clearTimeout(previewTimer.current);
      previewTimer.current = null;
      setPlaying(false);
      setActive(id);
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        document.getElementById('screens')?.scrollIntoView({ block: 'start' });
      });
    }

    function followRepeatedLink(event) {
      const link = event.target.closest('a[href^="#"]');
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !link) return;
      if (link.hash === window.location.hash) followLink();
    }

    followLink();
    window.addEventListener('hashchange', followLink);
    document.addEventListener('click', followRepeatedLink);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('hashchange', followLink);
      document.removeEventListener('click', followRepeatedLink);
    };
  }, [anchors]);

  function selectTab(id) {
    stopPreview();
    setActive(id);
  }

  function handleTabKey(event) {
    const index = items.findIndex(({ id }) => event.target.id === `${id}-tab`);
    if (index < 0) return;

    const targets = {
      ArrowLeft: (index - 1 + items.length) % items.length,
      ArrowRight: (index + 1) % items.length,
      Home: 0,
      End: items.length - 1,
    };
    const target = items[targets[event.key]];
    if (!target) return;

    event.preventDefault();
    selectTab(target.id);
    document.getElementById(`${target.id}-tab`)?.focus();
  }

  function togglePreview() {
    if (playing) {
      stopPreview();
      return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setActive(active === REPORTS ? HOME : REPORTS);
      return;
    }

    setActive(HOME);
    setPlaying(true);
    previewTimer.current = window.setTimeout(() => {
      previewTimer.current = null;
      setActive(REPORTS);
      setPlaying(false);
    }, 2600);
  }

  return (
    <Section id="screens" title={preview.heading} variant="raised" className="research-preview">
      <p className="research-preview__intro">{preview.intro}</p>
      <div className="research-preview__controls">
        <div className="research-preview__tabs" role="tablist" aria-label={preview.tabLabel} onKeyDown={handleTabKey}>
          {items.map(({ id, tab }) => (
            <button
              key={id}
              id={`${id}-tab`}
              type="button"
              role="tab"
              aria-selected={active === id}
              aria-controls={id}
              tabIndex={active === id ? 0 : -1}
              onClick={() => selectTab(id)}
            >
              {tab}
            </button>
          ))}
        </div>
        <button className="research-preview__play" type="button" onClick={togglePreview}>
          <span className="research-preview__play-mark" data-playing={playing} aria-hidden="true" />
          {playing ? preview.stopPreview : preview.playPreview}
        </button>
      </div>
      {items.map(({ id, title, description, details, diagram, note, image }) => (
        <article
          key={id}
          id={id}
          role="tabpanel"
          aria-labelledby={`${id}-tab`}
          tabIndex={0}
          hidden={active !== id}
          className="research-preview__panel"
          data-report={id === REPORTS}
          onPointerDownCapture={playing ? stopPreview : undefined}
          onKeyDownCapture={playing ? stopPreview : undefined}
        >
          {active === id && (
            <div className={`research-preview__body${diagram || image ? ' research-preview__body--illustrated' : ''}`}>
              <div className="research-preview__copy">
                <h3>{title}</h3>
                <p>{description}</p>
                {details && (
                  <dl className="research-preview__details">
                    {details.map(({ label, description: meaning }) => (
                      <div key={label}>
                        <dt>{label}</dt>
                        <dd>{meaning}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                {note && <p className="research-preview__note">{note}</p>}
              </div>
              {(diagram || image) && (
                <div className="research-preview__visual">
                  {diagram && <PriceLevelsDemo copy={diagram} />}
                  {image && (
                    <DeviceFrame
                      image={image}
                      sizes="(min-width: 880px) 320px, min(80vw, 296px)"
                      caption={image.caption}
                    />
                  )}
                </div>
              )}
            </div>
          )}
        </article>
      ))}
    </Section>
  );
}
