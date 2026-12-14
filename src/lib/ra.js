import site from '../config/site.config.json';
import { hasNeeds } from '../components/ui/NeedsFlag.jsx';

/** True once name, SEBI registration number and validity are all supplied (M8). */
export const raIdentityResolved = !['name', 'registrationNumber', 'registrationValidity'].some((k) =>
  hasNeeds(site.ra[k]),
);

/** Registration details are shown in production only when resolved; in development always (flagged). */
export const showRaDetails = raIdentityResolved || import.meta.env.DEV;

/** A value is shown when it is resolved, or in development (flagged). */
export const showValue = (value) => !hasNeeds(value) || import.meta.env.DEV;
