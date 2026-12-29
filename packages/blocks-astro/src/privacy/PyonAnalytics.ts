import type { PyonConsentPreferences, PyonConsentStore } from './PyonConsent';

/**
 * Cliente reutilizable de analítica y atribución UTM con privacidad por defecto
 * (Ley N° 21.719 — Chile):
 * - Atribución UTM / referrer guardada SOLO en sessionStorage (sin cookies).
 * - Google Analytics 4 (Consent Mode v2, anonymize_ip) y Cloudflare Web Analytics
 *   NO se cargan hasta recibir consentimiento explícito de analítica.
 * - Meta Pixel NO se carga hasta recibir consentimiento explícito de marketing.
 */

export interface PyonTrafficAttribution {
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  referrerHost?: string;
  landingPath: string;
}

export interface PyonAnalyticsClientOptions<TEventName extends string = string> {
  consent: PyonConsentStore;
  attributionKey?: string;
  ga4Id?: string;
  cfBeaconToken?: string;
  metaPixelId?: string;
  metaContactEvents?: readonly TEventName[];
  dispatchCustomEvent?: string;
}

export interface PyonAnalyticsClient<TEventName extends string = string> {
  captureTrafficAttribution: () => PyonTrafficAttribution | null;
  getTrafficAttribution: () => PyonTrafficAttribution | null;
  formatAttributionLabel: (attr?: PyonTrafficAttribution | null) => string | undefined;
  trackEvent: (name: TEventName, params?: Record<string, unknown>) => void;
  init: () => void;
}

type PyonAnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  fbq?: ((...args: unknown[]) => void) & {
    queue?: unknown[];
    loaded?: boolean;
    version?: string;
    push?: (...args: unknown[]) => void;
  };
  _fbq?: unknown;
  plausible?: (eventName: string, options?: { props?: Record<string, unknown> }) => void;
  umami?: { track?: (eventName: string, data?: Record<string, unknown>) => void };
};

function sanitizeToken(value: string | null): string | undefined {
  if (!value) return undefined;
  const cleaned = value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9._-]/g, '')
    .slice(0, 64);
  return cleaned || undefined;
}

export function createPyonAnalyticsClient<TEventName extends string = string>(
  options: PyonAnalyticsClientOptions<TEventName>,
): PyonAnalyticsClient<TEventName> {
  const {
    consent,
    attributionKey = 'pyon-attribution',
    ga4Id = '',
    cfBeaconToken = '',
    metaPixelId = '',
    metaContactEvents = [],
    dispatchCustomEvent,
  } = options;

  let gaLoaded = false;
  let metaLoaded = false;
  let cfLoaded = false;
  let initialized = false;
  const contactEventSet = new Set<string>(metaContactEvents);

  const captureTrafficAttribution = (): PyonTrafficAttribution | null => {
    if (typeof window === 'undefined') return null;
    try {
      const existingRaw = window.sessionStorage.getItem(attributionKey);
      const params = new URLSearchParams(window.location.search);
      const utmSource = sanitizeToken(params.get('utm_source'));
      const utmMedium = sanitizeToken(params.get('utm_medium'));
      const utmCampaign = sanitizeToken(params.get('utm_campaign'));

      let referrerHost: string | undefined;
      if (document.referrer) {
        try {
          const refUrl = new URL(document.referrer);
          if (refUrl.hostname && refUrl.hostname !== window.location.hostname) {
            referrerHost = refUrl.hostname.replace(/^www\./, '').slice(0, 80);
          }
        } catch {
          // Ignora URLs de referrer inválidas
        }
      }

      if (utmSource || utmMedium || utmCampaign || !existingRaw) {
        const data: PyonTrafficAttribution = {
          utmSource,
          utmMedium,
          utmCampaign,
          referrerHost: utmSource ? undefined : referrerHost,
          landingPath: window.location.pathname,
        };
        window.sessionStorage.setItem(attributionKey, JSON.stringify(data));
        return data;
      }

      return JSON.parse(existingRaw) as PyonTrafficAttribution;
    } catch {
      return null;
    }
  };

  const getTrafficAttribution = (): PyonTrafficAttribution | null => {
    if (typeof window === 'undefined') return null;
    try {
      const raw = window.sessionStorage.getItem(attributionKey);
      return raw ? (JSON.parse(raw) as PyonTrafficAttribution) : null;
    } catch {
      return null;
    }
  };

  const formatAttributionLabel = (
    attr: PyonTrafficAttribution | null = getTrafficAttribution(),
  ): string | undefined => {
    if (!attr) return undefined;
    if (attr.utmSource) {
      const parts = [attr.utmSource];
      if (attr.utmCampaign) parts.push(attr.utmCampaign);
      return parts.join(' / ');
    }
    if (attr.referrerHost) {
      return attr.referrerHost;
    }
    return undefined;
  };

  const loadGa4 = (prefs: PyonConsentPreferences): void => {
    if (!ga4Id || typeof window === 'undefined') return;
    const win = window as PyonAnalyticsWindow;
    win.dataLayer = win.dataLayer || [];
    if (!win.gtag) {
      win.gtag = function gtag() {
        // biome-ignore lint/complexity/noArguments: Google tag snippet requiere objeto arguments
        win.dataLayer?.push(arguments);
      };
    }

    if (!gaLoaded) {
      gaLoaded = true;
      win.gtag('consent', 'default', {
        ad_storage: prefs.marketing ? 'granted' : 'denied',
        ad_user_data: prefs.marketing ? 'granted' : 'denied',
        ad_personalization: prefs.marketing ? 'granted' : 'denied',
        analytics_storage: prefs.analytics ? 'granted' : 'denied',
      });
      win.gtag('js', new Date());
      win.gtag('config', ga4Id, { anonymize_ip: true });

      const script = document.createElement('script');
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`;
      document.head.appendChild(script);
    } else {
      win.gtag('consent', 'update', {
        ad_storage: prefs.marketing ? 'granted' : 'denied',
        ad_user_data: prefs.marketing ? 'granted' : 'denied',
        ad_personalization: prefs.marketing ? 'granted' : 'denied',
        analytics_storage: prefs.analytics ? 'granted' : 'denied',
      });
    }
  };

  const loadMetaPixel = (): void => {
    if (!metaPixelId || metaLoaded || typeof window === 'undefined') return;
    metaLoaded = true;
    const win = window as PyonAnalyticsWindow;
    const fbq = function fbqFn() {
      // biome-ignore lint/complexity/noArguments: Meta Pixel requiere firma de cola con arguments
      fbq.queue?.push(arguments);
    } as NonNullable<PyonAnalyticsWindow['fbq']>;
    fbq.queue = [];
    fbq.loaded = true;
    fbq.version = '2.0';
    fbq.push = fbq;
    win.fbq = fbq;
    win._fbq = fbq;

    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(script);

    fbq('init', metaPixelId);
    fbq('track', 'PageView');
  };

  const loadCloudflareBeacon = (): void => {
    if (!cfBeaconToken || cfLoaded || typeof window === 'undefined') return;
    cfLoaded = true;
    const script = document.createElement('script');
    script.defer = true;
    script.src = 'https://static.cloudflareinsights.com/beacon.min.js';
    script.setAttribute('data-cf-beacon', JSON.stringify({ token: cfBeaconToken }));
    document.head.appendChild(script);
  };

  const applyConsentTrackers = (prefs: PyonConsentPreferences): void => {
    if (prefs.analytics) {
      loadCloudflareBeacon();
      loadGa4(prefs);
    } else if (gaLoaded) {
      loadGa4(prefs);
    }

    if (prefs.marketing) {
      loadMetaPixel();
    }
  };

  const trackEvent = (name: TEventName, params: Record<string, unknown> = {}): void => {
    if (typeof window === 'undefined') return;

    const attr = getTrafficAttribution();
    const payload: Record<string, unknown> = {
      ...params,
      ...(attr?.utmSource ? { traffic_source: attr.utmSource } : {}),
    };

    if (dispatchCustomEvent) {
      window.dispatchEvent(
        new CustomEvent(dispatchCustomEvent, {
          detail: {
            event: name,
            timestamp: new Date().toISOString(),
            ...payload,
          },
        }),
      );
    }

    const stored = consent.getStoredConsent();
    if (!stored?.analytics) return;

    const win = window as PyonAnalyticsWindow;
    if (typeof win.gtag === 'function') {
      win.gtag('event', name, payload);
    }
    if (typeof win.plausible === 'function') {
      win.plausible(name, { props: payload });
    }
    if (typeof win.umami?.track === 'function') {
      win.umami.track(name, payload);
    }
    if (stored.marketing && typeof win.fbq === 'function' && contactEventSet.has(name)) {
      win.fbq('track', 'Contact', payload);
    }
  };

  const init = (): void => {
    if (typeof window === 'undefined' || initialized) return;
    initialized = true;

    captureTrafficAttribution();

    const existing = consent.getStoredConsent();
    if (existing) {
      applyConsentTrackers(existing);
    }

    consent.subscribeConsentChange((next) => {
      applyConsentTrackers(next);
    });
  };

  return {
    captureTrafficAttribution,
    getTrafficAttribution,
    formatAttributionLabel,
    trackEvent,
    init,
  };
}
