import site from '../config/site.config.json';
import { isConfigured } from './configured.js';

/** True once name, SEBI registration number and validity are all supplied (M8). */
export const raIdentityResolved = ['name', 'registrationNumber', 'registrationValidity'].every((key) =>
  isConfigured(site.ra?.[key]),
);
