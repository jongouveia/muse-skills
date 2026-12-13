// Consent rules for Microsoft Clarity. Shared by the Worker (geo header), the
// banner script (browser), and scripts/consent.test.mjs. Plain JS so Node's
// test runner and Wrangler's bundler both import it without a build step.
//
// Clarity needs a consent signal for visits from the EEA, the UK and
// Switzerland (Microsoft, since 2025-10-31). Visitors there get the banner and
// Clarity runs cookieless until they accept. Everyone else gets Clarity as
// before, with no banner and no consent call, unless the browser sends Global
// Privacy Control: that counts as a decline everywhere.

export const CLARITY_ID = 'zsiakkz8ao';
export const STORAGE_KEY = 'muse.consent';

// EU 27, plus the EU outermost regions and Åland, which carry their own ISO
// codes in geo lookups; then Iceland, Liechtenstein, Norway (EEA), the UK and
// Switzerland.
const CONSENT_COUNTRIES = new Set([
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE',
  'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE',
  'GP', 'MQ', 'GF', 'RE', 'YT', 'MF', 'AX',
  'IS', 'LI', 'NO',
  'GB', 'CH',
]);

// Cloudflare sends XX when it has no country and T1 for Tor.
const UNKNOWN_COUNTRIES = new Set(['XX', 'T1']);

/** @returns {'eea' | 'other' | null} null when the country is unknown. */
export function regionForCountry(country) {
  if (typeof country !== 'string' || country.length !== 2) return null;
  const code = country.toUpperCase();
  if (UNKNOWN_COUNTRIES.has(code)) return null;
  return CONSENT_COUNTRIES.has(code) ? 'eea' : 'other';
}

const ATLANTIC_IN_REGION = new Set([
  'Atlantic/Reykjavik', 'Atlantic/Canary', 'Atlantic/Madeira', 'Atlantic/Azores',
]);

export function isConsentTimeZone(timeZone) {
  if (typeof timeZone !== 'string') return false;
  return timeZone.startsWith('Europe/') || ATLANTIC_IN_REGION.has(timeZone);
}

/**
 * The Worker sets data-consent-region from the visitor's IP country. Without
 * it (Vercel rollback, unknown country), the browser time zone decides.
 */
export function inConsentRegion({ region, timeZone }) {
  if (region === 'eea') return true;
  if (region === 'other') return false;
  return isConsentTimeZone(timeZone);
}

/**
 * @param {{ inRegion: boolean, choice: string | null, optOut: boolean, gpc?: boolean }} input
 *   optOut: Global Privacy Control or Do Not Track. gpc: Global Privacy Control alone.
 * @returns {{ consent: 'granted' | 'denied' | null, banner: boolean }}
 *   consent null means no consentv2 call (Clarity as before).
 */
export function consentPlan({ inRegion, choice, optOut, gpc = false }) {
  // Global Privacy Control counts as a decline for every visitor and wins
  // over a stored Accept, in and out of region.
  if (gpc) return { consent: 'denied', banner: false };
  // Otherwise a stored choice wins everywhere: anyone can accept or decline
  // from Cookie settings.
  if (choice === 'granted') return { consent: 'granted', banner: false };
  if (choice === 'denied') return { consent: 'denied', banner: false };
  if (!inRegion) return { consent: null, banner: false };
  // In region, Do Not Track counts as a decline too. Outside it, DNT changes
  // nothing: only GPC carries legal weight there.
  if (optOut) return { consent: 'denied', banner: false };
  return { consent: 'denied', banner: true };
}

export function hasGpcSignal(nav) {
  return nav?.globalPrivacyControl === true;
}

export function hasOptOutSignal(nav, win) {
  return hasGpcSignal(nav) || nav?.doNotTrack === '1' || win?.doNotTrack === '1';
}

export function clarityConsentArgs(state) {
  return ['consentv2', { ad_Storage: state, analytics_Storage: state }];
}

// Clarity's queue stub, as in Microsoft's tag snippet.
function clarityStub(win) {
  win.clarity = win.clarity || function () { (win.clarity.q = win.clarity.q || []).push(arguments); };
  return win.clarity;
}

/** Sends the consent state to Clarity (queued if the tag has not loaded). */
export function sendClarityConsent(win, state) {
  clarityStub(win)(...clarityConsentArgs(state));
}

/**
 * Loads the Clarity tag once. The consent call goes in the queue first, so
 * Clarity starts in the right mode before it records anything.
 */
export function loadClarity(win, doc, consent) {
  if (consent) sendClarityConsent(win, consent);
  else clarityStub(win);
  if (doc.querySelector('script[src^="https://www.clarity.ms/tag/"]')) return false;
  const script = doc.createElement('script');
  script.async = true;
  script.src = `https://www.clarity.ms/tag/${CLARITY_ID}`;
  doc.head.appendChild(script);
  return true;
}

/** Removes _clck and _clsk on this host and its parent domain. */
export function clearClarityCookies(doc, hostname) {
  const parent = `.${hostname.split('.').slice(-2).join('.')}`;
  const domains = ['', hostname, parent];
  const names = (doc.cookie || '').split(';').map((part) => part.split('=')[0].trim());
  for (const name of names) {
    if (name !== '_clck' && name !== '_clsk') continue;
    for (const domain of domains) {
      doc.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ''}`;
    }
  }
}

export function readChoice(storage) {
  try {
    const value = storage?.getItem(STORAGE_KEY);
    return value === 'granted' || value === 'denied' ? value : null;
  } catch {
    return null;
  }
}

export function writeChoice(storage, value) {
  try { storage?.setItem(STORAGE_KEY, value); } catch { /* storage blocked: the choice lasts this page view */ }
}

/** True when the browser's GPC signal blocks an Accept. */
export function acceptBlocked(nav) {
  return hasGpcSignal(nav);
}

/**
 * The consent state a stored choice may set, or null when it sets none.
 * While GPC is on, a granted choice (for example from another tab) stays
 * denied.
 */
export function effectiveChoice(nav, choice) {
  if (choice !== 'granted' && choice !== 'denied') return null;
  return choice === 'granted' && acceptBlocked(nav) ? 'denied' : choice;
}

/**
 * Applies a visitor's choice: stores it, tells Clarity, and on decline
 * removes the Clarity cookies. While GPC is on, Accept is refused: nothing
 * is stored or sent, and the function returns false.
 * @returns {boolean} whether the choice was applied.
 */
export function applyChoice(win, doc, value) {
  if (value === 'granted' && acceptBlocked(win.navigator)) return false;
  writeChoice(win.localStorage, value);
  sendClarityConsent(win, value);
  if (value === 'denied') clearClarityCookies(doc, win.location.hostname);
  return true;
}

/**
 * Page start: decides the plan, then loads Clarity in that mode.
 * @returns {{ consent: 'granted' | 'denied' | null, banner: boolean }}
 */
export function startConsent(win, doc) {
  let timeZone;
  try { timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch { timeZone = undefined; }
  const plan = consentPlan({
    inRegion: inConsentRegion({ region: doc.documentElement.dataset.consentRegion, timeZone }),
    choice: readChoice(win.localStorage),
    optOut: hasOptOutSignal(win.navigator, win),
    gpc: hasGpcSignal(win.navigator),
  });
  if (plan.consent === 'denied') clearClarityCookies(doc, win.location.hostname);
  loadClarity(win, doc, plan.consent);
  return plan;
}
