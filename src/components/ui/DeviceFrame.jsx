/**
 * CSS phone frame around a real screenshot.
 * image: { src, srcSet?, width, height, alt }
 * priority: true for the LCP image (eager + high fetch priority, never lazy).
 */
export default function DeviceFrame({ image, sizes, priority = false, caption, className = '' }) {
  if (!image) return null;

  return (
    <figure className={`device ${className}`.trim()}>
      <div className="device__screen">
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
      </div>
      {caption ? <figcaption className="device__caption">{caption}</figcaption> : null}
    </figure>
  );
}
