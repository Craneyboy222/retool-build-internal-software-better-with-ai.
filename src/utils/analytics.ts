/* Analytics utilities */

import { logEvent } from './logger';

export function trackEvent(event: string, data: any = {}): void {
  logEvent('Tracking event', { event, data });
  // Send to analytics provider
  // analyticsProvider.track(event, data);
}

export function logPageView(page: string): void {
  trackEvent('Page View', { page });
}

export function logError(error: Error): void {
  trackEvent('Error', { message: error.message, stack: error.stack });
}