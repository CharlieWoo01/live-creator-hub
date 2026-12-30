/**
 * Optional PostHog analytics. Nothing is downloaded or sent unless PUBLIC_POSTHOG_KEY is set at
 * build time AND the visitor has agreed. PostHog keeps its state in memory only, so it sets no
 * cookies and cannot recognise a visitor from one page load to the next.
 */
import type { PostHog } from 'posthog-js-lite';

const key: string | undefined = import.meta.env.PUBLIC_POSTHOG_KEY;
const host: string = import.meta.env.PUBLIC_POSTHOG_HOST || 'https://eu.i.posthog.com';
const consentKey = 'analytics-consent';

type Consent = 'granted' | 'denied';

/** The saved choice, or null if the visitor has not been asked yet. */
export function getConsent(): Consent | null {
  const { doNotTrack, globalPrivacyControl } = navigator as Navigator & {
    globalPrivacyControl?: boolean;
  };
  if (doNotTrack === '1' || globalPrivacyControl) return 'denied';
  try {
    const saved = localStorage.getItem(consentKey);
    return saved === 'granted' || saved === 'denied' ? saved : null;
  } catch {
    return 'denied'; // Without storage we cannot remember an answer, so do not ask or track.
  }
}

let client: Promise<PostHog> | undefined;

export function track(event: string, properties: Record<string, string> = {}) {
  if (!key || getConsent() !== 'granted') return;
  client ??= import('posthog-js-lite').then(
    ({ PostHog }) =>
      new PostHog(key, {
        host,
        persistence: 'memory',
        autocapture: false,
        preloadFeatureFlags: false,
      }),
  );
  // Analytics must never break the page, for example when a blocker stops the download.
  client.then((posthog) => posthog.capture(event, properties)).catch(() => {});
}

export function setConsent(consent: Consent) {
  localStorage.setItem(consentKey, consent);
  if (consent === 'granted') track('$pageview');
}

const usedCalculators = new Set<string>();

/** Counts each calculator once per page view. The numbers entered are never sent. */
export function trackCalculator(calculator: string) {
  if (usedCalculators.has(calculator)) return;
  usedCalculators.add(calculator);
  track('calculator_used', { calculator });
}
