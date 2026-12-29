/**
 * Gestor reutilizable de consentimiento de cookies y rastreadores alineado con
 * la Ley N° 21.719 (Protección de Datos Personales en Chile).
 * - Privacidad por defecto: analytics = false, marketing = false.
 * - Solo el almacenamiento técnico esencial opera sin consentimiento.
 */

export interface PyonConsentPreferences {
  version: 1;
  essential: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
}

export interface PyonConsentStoreOptions {
  storageKey?: string;
  eventPrefix?: string;
}

export interface PyonConsentStore {
  readonly storageKey: string;
  readonly consentEventName: string;
  readonly openPrefsEventName: string;
  createDefaultConsent: () => PyonConsentPreferences;
  getStoredConsent: () => PyonConsentPreferences | null;
  hasAnsweredConsent: () => boolean;
  saveConsent: (prefs: { analytics: boolean; marketing: boolean }) => PyonConsentPreferences;
  subscribeConsentChange: (handler: (prefs: PyonConsentPreferences) => void) => () => void;
  openCookiePreferences: () => void;
  subscribeOpenCookiePreferences: (handler: () => void) => () => void;
}

export function createPyonConsentStore(options: PyonConsentStoreOptions = {}): PyonConsentStore {
  const storageKey = options.storageKey || 'pyon-consent-v1';
  const prefix = options.eventPrefix || 'pyon';
  const consentEventName = `${prefix}:consent-changed`;
  const openPrefsEventName = `${prefix}:open-cookie-prefs`;

  const createDefaultConsent = (): PyonConsentPreferences => ({
    version: 1,
    essential: true,
    analytics: false,
    marketing: false,
    updatedAt: new Date().toISOString(),
  });

  const getStoredConsent = (): PyonConsentPreferences | null => {
    if (typeof window === 'undefined') return null;
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as Partial<PyonConsentPreferences>;
      if (parsed.version !== 1 || typeof parsed.analytics !== 'boolean' || typeof parsed.marketing !== 'boolean') {
        return null;
      }
      return {
        version: 1,
        essential: true,
        analytics: parsed.analytics,
        marketing: parsed.marketing,
        updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
      };
    } catch {
      return null;
    }
  };

  const hasAnsweredConsent = (): boolean => getStoredConsent() !== null;

  const saveConsent = (prefs: { analytics: boolean; marketing: boolean }): PyonConsentPreferences => {
    const next: PyonConsentPreferences = {
      version: 1,
      essential: true,
      analytics: Boolean(prefs.analytics),
      marketing: Boolean(prefs.marketing),
      updatedAt: new Date().toISOString(),
    };
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        // Ignora errores de cuota o modo privado estricto
      }
      window.dispatchEvent(new CustomEvent<PyonConsentPreferences>(consentEventName, { detail: next }));
    }
    return next;
  };

  const subscribeConsentChange = (handler: (prefs: PyonConsentPreferences) => void): (() => void) => {
    if (typeof window === 'undefined') return () => {};
    const listener = (ev: Event) => {
      const detail = (ev as CustomEvent<PyonConsentPreferences>).detail;
      if (detail) handler(detail);
    };
    window.addEventListener(consentEventName, listener);
    return () => window.removeEventListener(consentEventName, listener);
  };

  const openCookiePreferences = (): void => {
    if (typeof window === 'undefined') return;
    window.dispatchEvent(new CustomEvent(openPrefsEventName));
  };

  const subscribeOpenCookiePreferences = (handler: () => void): (() => void) => {
    if (typeof window === 'undefined') return () => {};
    window.addEventListener(openPrefsEventName, handler);
    return () => window.removeEventListener(openPrefsEventName, handler);
  };

  return {
    storageKey,
    consentEventName,
    openPrefsEventName,
    createDefaultConsent,
    getStoredConsent,
    hasAnsweredConsent,
    saveConsent,
    subscribeConsentChange,
    openCookiePreferences,
    subscribeOpenCookiePreferences,
  };
}
