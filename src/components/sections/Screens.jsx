import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import preview from '../../content/screens.json';
import { screenshot } from '../../lib/images.js';
import { isReload } from '../../lib/scrollPosition.js';
import useMobile from '../../lib/useMobile.js';
import Section from '../layout/Section.jsx';
import DeviceFrame from '../ui/DeviceFrame.jsx';
import PriceLevelsDemo, { PriceLadder } from '../ui/PriceLevelsDemo.jsx';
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
const { diagram, details: definitions } = items.find((item) => item.diagram);
const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');

// Equal-width slides snap to the centre, with half the remaining space at either end.
function showSlide(track, index, animate = true) {
  if (!track || last < 1) return;
  track.scrollTo({
    left: (track.scrollWidth - track.clientWidth) * index / last,
    behavior: animate && motion.matches ? 'smooth' : 'instant',
  });
}

function AppCarousel({ track, active, onChange }) {
  function followScroll(event) {
    const { scrollLeft, scrollWidth, clientWidth } = event.currentTarget;
    const extent = scrollWidth - clientWidth;
    if (!extent) return;
    const index = Math.round(last * scrollLeft / extent);
    onChange(Math.max(0, Math.min(index, last)));
  }

  return (
    <Section id="screens" title={preview.heading} className="app-carousel">
      <div
        className="app-carousel__track"
        ref={track}
        role="group"
        aria-label={preview.tabLabel}
        tabIndex={0}
        onScroll={followScroll}
      >
        {items.map(({ id, image, mobileCaption }, index) => (
          <figure key={id} id={id} data-active={active === index}>
            {image && (
              <span className="device__screen">
                <img
                  src={image.srcLarge ?? image.src}
                  width={image.width}
                  height={image.height}
                  alt={image.alt}
                  loading="lazy"
                  decoding="async"
                />
              </span>
            )}
            <figcaption>{mobileCaption}</figcaption>
          </figure>
        ))}
      </div>
      <div className="app-carousel__dots" role="group" aria-label={preview.pickerLabel}>
        {items.map(({ id, mobileCaption }, index) => (
          <button
            key={id}
            type="button"
            aria-label={mobileCaption}
            aria-controls={id}
            aria-current={active === index}
            onClick={() => showSlide(track.current, index)}
          />
        ))}
      </div>
    </Section>
  );
}

export default function Screens() {
  const mobile = useMobile();
  const [active, setActive] = useState(() =>
    Math.max(0, items.findIndex(({ id }) => id === window.location.hash.slice(1))));
  const [playing, setPlaying] = useState(false);
  const [canPlay, setCanPlay] = useState(motion.matches);
  const controls = useRef(null);
  const track = useRef(null);

  function selectTab(index) {
    setPlaying(false);
    setActive(index);
  }

  useLayoutEffect(() => {
    if (!mobile) return;
    setPlaying(false);
    // Restore the selected desktop tab only when crossing the breakpoint.
    showSlide(track.current, active, false);
  }, [mobile]);

  useEffect(() => {
    function changeMotion() {
      setPlaying(false);
      setCanPlay(motion.matches);
    }
    motion.addEventListener('change', changeMotion);
    return () => motion.removeEventListener('change', changeMotion);
  }, []);

  useEffect(() => {
    if (!playing || !controls.current || !('IntersectionObserver' in window)) return undefined;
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
        showSlide(track.current, index, false);
        document.getElementById('screens')?.scrollIntoView({ block: 'start' });
      });
    }

    function followRepeatedLink(event) {
      const link = event.target.closest('a[href^="#"]');
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !link) return;
      if (link.hash === window.location.hash) followLink();
    }

    // Restore the linked slide on reload without moving the page to the carousel.
    if (!isReload) followLink();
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

  if (mobile) {
    return (
      <>
        <Section id="prices" title={diagram.heading} variant="raised" className="price-guide">
          <PriceLadder copy={diagram} definitions={definitions} />
        </Section>
        <AppCarousel track={track} active={active} onChange={setActive} />
      </>
    );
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
        {items.map(({ id, title, description, details, note, image }, index) => (
          <article
            key={id}
            id={id}
            role="tabpanel"
            aria-labelledby={`${id}-tab`}
            tabIndex={0}
            inert={active !== index}
            aria-hidden={active !== index}
            className="research-preview__panel"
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
            </div>
            {image && (
              <div className="research-preview__visual">
                <DeviceFrame image={image} sizes="214px" caption={image.caption} />
              </div>
            )}
          </article>
        ))}
      </div>
      <PriceLevelsDemo copy={diagram} />
    </Section>
  );
}
