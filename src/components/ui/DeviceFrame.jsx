import { useId, useLayoutEffect, useRef, useState } from 'react';
import layout from '../../content/layout.json';
import { isMobile } from '../../lib/useMobile.js';
import Icon from './Icon.jsx';
import '../../styles/device.css';

const { preview } = layout;

/**
 * CSS phone frame around a real screenshot.
 * image: { src, srcSet?, width, height, alt }
 * priority: true for the LCP image (eager + high fetch priority, never lazy).
 */
export default function DeviceFrame({ image, sizes, priority = false, caption, children }) {
  const dialog = useRef(null);
  const trigger = useRef(null);
  const viewport = useRef(null);
  const id = useId();
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  useLayoutEffect(() => {
    if (!zoomed || !isMobile()) return;
    // Arrow keys can pan the enlarged image immediately after keyboard zoom.
    if (dialog.current?.querySelector('button:focus-visible')) {
      viewport.current?.focus({ preventScroll: true });
    }
  }, [zoomed]);

  if (!image) return null;

  function showPreview() {
    dialog.current.showModal();
    setOpen(true);
  }

  function resetPreview() {
    setOpen(false);
    setZoomed(false);
    trigger.current?.focus({ preventScroll: true });
  }

  return (
    <>
      <figure className="device">
        <button
          type="button"
          className="device__trigger"
          ref={trigger}
          aria-label={preview.open.replace('{image}', image.alt)}
          aria-describedby={caption ? `${id}-caption` : undefined}
          aria-haspopup="dialog"
          aria-controls={id}
          onClick={showPreview}
        >
          <span className="device__screen">
            <img
              src={image.src}
              srcSet={image.srcSet}
              sizes={sizes}
              width={image.width}
              height={image.height}
              alt={image.alt}
              loading={priority ? 'eager' : 'lazy'}
              fetchPriority={priority ? 'high' : 'auto'}
              decoding="async"
            />
            {children}
          </span>
          <span className="device__caption">
            {caption && <span id={`${id}-caption`}>{caption}</span>}
            <span className="device__link"><Icon name="zoom" size={16} />{preview.enlarge}</span>
          </span>
        </button>
      </figure>
      <dialog
        id={id}
        ref={dialog}
        className="device-viewer"
        aria-label={preview.title}
        aria-describedby={caption ? `${id}-description` : undefined}
        onClose={resetPreview}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="device-viewer__body">
          <div className="device-viewer__tools">
            <button type="button" aria-controls={`${id}-image`} onClick={() => setZoomed((value) => !value)}>
              <Icon name="zoom" size={18} />{zoomed ? preview.fit : preview.zoom}
            </button>
            <button type="button" onClick={() => dialog.current.close()}>
              <Icon name="close" size={19} />{preview.close}
            </button>
          </div>
          <div
            ref={viewport}
            id={`${id}-image`}
            className="device-viewer__viewport"
            data-zoomed={zoomed}
            tabIndex={zoomed ? 0 : undefined}
            role={zoomed ? 'region' : undefined}
            aria-label={zoomed ? preview.scroll : undefined}
          >
            {open && (
              <img
                src={image.src}
                srcSet={image.srcSet}
                sizes="(width < 1040px) and (pointer: coarse) max(100vw, 32rem), (width < 740px) max(100vw, 32rem), 32rem"
                width={image.width}
                height={image.height}
                alt={image.alt}
              />
            )}
          </div>
          {caption && <p id={`${id}-description`}>{caption}</p>}
        </div>
      </dialog>
    </>
  );
}
