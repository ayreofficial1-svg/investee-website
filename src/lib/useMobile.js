import { useSyncExternalStore } from 'react';

// Keep the same controls and open dialogs when a phone turns sideways.
const query = window.matchMedia('(width < 740px), (width < 1040px) and (height <= 520px) and (pointer: coarse)');

function subscribe(onChange) {
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

export const isMobile = () => query.matches;

export default function useMobile() {
  return useSyncExternalStore(subscribe, isMobile);
}
