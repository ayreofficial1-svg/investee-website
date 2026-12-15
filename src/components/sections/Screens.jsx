import { useEffect, useRef, useState } from 'react';
import preview from '../../content/screens.json';
import { screenshot } from '../../lib/images.js';
import Section from '../layout/Section.jsx';
import DeviceFrame from '../ui/DeviceFrame.jsx';
import PriceLevelsDemo from '../ui/PriceLevelsDemo.jsx';
import '../../styles/research.css';

function findImage(captures) {
  for (const { stem, alt, caption } of captures) {
    const image = screenshot(stem);
    if (image) return { ...image, alt, caption };
  }
  return null;
}

const items = preview.items.map((item) => ({ ...item, image: findImage(item.captures) }))
  .filter(({ optional, image }) => !optional || image);
const last = items.length - 1;
const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');

export default function Screens() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [canPlay, setCanPlay] = useState(motion.matches);
  const controls = useRef(null);

  function selectTab(index) {
    setPlaying(false);
    setActive(index);
  }

  useEffect(() => {
    function changeMotion() {
      setPlaying(false);
      setCanPlay(motion.matches);
    }
    motion.addEventListener('change', changeMotion);
    return () => motion.removeEventListener('change', changeMotion);
  }, []);

  useEffect(() => {
    if (!playing || !('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) setPlaying(false);
    });
    observer.observe(controls.current);
    return () => observer.disconnect();
  }, [playing]);

  useEffect(() => {
    if (!playing) return undefined;
    const timer = window.setTimeout(() => {
      setActive(active + 1);
      if (active + 1 === last) setPlaying(false);
    }, 4200);
    return () => window.clearTimeout(timer);
  }, [playing, active]);

  useEffect(() => {
    let frame;
    function followLink() {
      setPlaying(false);
      const index = items.findIndex(({ id }) => id === window.location.hash.slice(1));
      if (index < 0) return;

      setActive(index);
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
  }, []);

  function handleTabKey(event, index) {
    const targets = {
      ArrowLeft: (index - 1 + items.length) % items.length,
      ArrowRight: (index + 1) % items.length,
      Home: 0,
      End: last,
    };
    const next = targets[event.key];
    if (next === undefined) return;

    event.preventDefault();
    selectTab(next);
    document.getElementById(`${items[next].id}-tab`)?.focus();
  }

  function togglePreview() {
    if (!canPlay) {
      selectTab((active + 1) % items.length);
    } else if (playing) {
      setPlaying(false);
    } else {
      setActive(0);
      setPlaying(true);
    }
  }

  return (
    <Section id="screens" title={preview.heading} variant="raised" className="research-preview">
      <p className="research-preview__intro">{preview.intro}</p>
      <div className="research-preview__controls" ref={controls}>
        <div className="research-preview__tabs" role="tablist" aria-label={preview.tabLabel}>
          {items.map(({ id, tab }, index) => (
            <button
              key={id}
              id={`${id}-tab`}
              type="button"
              role="tab"
              aria-selected={active === index}
              aria-controls={id}
              tabIndex={active === index ? 0 : -1}
              onClick={() => selectTab(index)}
              onKeyDown={(event) => handleTabKey(event, index)}
            >
              {tab}
            </button>
          ))}
        </div>
        <button className="research-preview__play" type="button" onClick={togglePreview}>
          <span className="research-preview__play-mark" data-playing={playing} aria-hidden="true" />
          {!canPlay ? preview.nextPreview : playing ? preview.stopPreview : preview.playPreview}
        </button>
      </div>
      <div
        className="research-preview__panels"
        onFocusCapture={() => setPlaying(false)}
        onPointerDownCapture={() => setPlaying(false)}
      >
        {items.map(({ id, title, description, details, diagram, note, image }, index) => (
          <article
            key={id}
            id={id}
            role="tabpanel"
            aria-labelledby={`${id}-tab`}
            tabIndex={0}
            inert={active !== index}
            aria-hidden={active !== index}
            className={`research-preview__panel${diagram ? ' research-preview__panel--practice' : ''}`}
          >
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
              {diagram && <PriceLevelsDemo copy={diagram} />}
            </div>
            {image && (
              <div className="research-preview__visual">
                <DeviceFrame
                  image={image}
                  sizes={diagram ? '(min-width: 800px) 284px, 98px' : '(min-width: 800px) 214px, 196px'}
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
