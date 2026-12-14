import markLight160 from '../../assets/img/investee-mark-on-light-160.webp';
import markLight320 from '../../assets/img/investee-mark-on-light-320.webp';

// Source artwork is 1001 x 736. Used as-is (resized only), never redrawn.
const RATIO = 736 / 1001;

/** Light-theme brand mark. Decorative by default when used beside the name. */
export default function Logo({ width = 56, alt = '', className = '' }) {
  const height = Math.round(width * RATIO);
  return (
    <img
      className={className}
      src={markLight160}
      srcSet={`${markLight160} 160w, ${markLight320} 320w`}
      sizes={`${width}px`}
      width={width}
      height={height}
      alt={alt}
    />
  );
}
