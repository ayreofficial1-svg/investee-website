import { useEffect } from 'react';
import useMobile from '../../lib/useMobile.js';

export default function SectionMotion() {
  const mobile = useMobile();

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    if (!motion.matches || !('IntersectionObserver' in window)) return undefined;

    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.classList.add('section--entering');
        observer.unobserve(target);
      }
    }, { threshold: 0, rootMargin: '0px 0px -5% 0px' });

    document.querySelectorAll('main > .section').forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [mobile]);

  return null;
}
