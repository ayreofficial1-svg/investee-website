import markDark160 from '../../assets/img/investee-mark-on-dark-160.webp';
import markDark320 from '../../assets/img/investee-mark-on-dark-320.webp';
import markLight160 from '../../assets/img/investee-mark-on-light-160.webp';
import markLight320 from '../../assets/img/investee-mark-on-light-320.webp';

// Source artwork is 1001 x 736. Used as-is (resized only), never redrawn.
const RATIO = 736 / 1001;

/** Brand mark. Swaps to the dark-theme artwork via prefers-color-scheme. Decorative by default (alt=""). */
export default function Logo({ width = 56, alt = '', className = '' }) {
  const height = Math.round(width * RATIO);
  return (
    <picture className={className}>
      <source
        media="(prefers-color-scheme: dark)"
        srcSet={`${markDark160} 160w, ${markDark320} 320w`}
        sizes={`${width}px`}
      />
      <img
        src={markLight160}
        srcSet={`${markLight160} 160w, ${markLight320} 320w`}
        sizes={`${width}px`}
        width={width}
        height={height}
        alt={alt}
      />
    </picture>
  );
}
