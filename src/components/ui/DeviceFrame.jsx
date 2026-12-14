import NeedsFlag from './NeedsFlag.jsx';

/**
 * CSS phone frame around a real screenshot.
 * image: { src, srcSet?, width, height, alt } or null (shows a flagged empty state).
 * priority: true for the LCP image (eager + high fetch priority, never lazy).
 */
export default function DeviceFrame({ image, priority = false, caption, className = '' }) {
  return (
    <figure className={`device ${className}`.trim()}>
      <div className="device__screen">
        {image ? (
          <img
            src={image.src}
            srcSet={image.srcSet}
            sizes="260px"
            width={image.width}
            height={image.height}
            alt={image.alt}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : 'auto'}
            decoding={priority ? 'sync' : 'async'}
          />
        ) : (
          <div className="device__empty">
            <NeedsFlag value="[[NEEDS: screenshot]]" />
          </div>
        )}
      </div>
      {caption ? <figcaption className="device__caption">{caption}</figcaption> : null}
    </figure>
  );
}
