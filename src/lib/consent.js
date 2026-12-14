// Consent rules for Microsoft Clarity. Shared by the Worker (geo header), the
// banner script (browser), and scripts/consent.test.mjs. Plain JS so Node's
// test runner and Wrangler's bundler both import it without a build step.
//
// Clarity needs a consent signal for visits from the EEA, the UK and
// Switzerland (Microsoft, since 2025-10-31). Visitors there get the banner and
// the Clarity tag does not load until they accept: Clarity's cookieless mode
// (consentv2 denied) still lets the tag set CLID and sync Microsoft's MUID
// cookies on clarity.ms and bing.com, so nothing is requested from Clarity
// before consent. Everyone else gets Clarity as before, with no banner and no
// consent call, unless the browser sends Global Privacy Control or the visitor
// declined: then the tag does not load.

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
 * @returns {{ load: boolean, consent: 'granted' | 'denied' | null, banner: boolean }}
 *   load: whether the Clarity tag loads on this page. consent 'granted' is
 *   sent before the tag loads; 'denied' means no tag and the Clarity cookies
 *   are cleared; null means the tag loads with no consentv2 call (Clarity as
 *   before).
 */
export function consentPlan({ inRegion, choice, optOut, gpc = false }) {
  const none = (banner) => ({ load: false, consent: 'denied', banner });
  // Global Privacy Control counts as a decline for every visitor and wins
  // over a stored Accept, in and out of region.
  if (gpc) return none(false);
  // Otherwise a stored choice wins everywhere: anyone can accept or decline
  // from Cookie settings.
  if (choice === 'granted') return { load: true, consent: 'granted', banner: false };
  if (choice === 'denied') return none(false);
  if (!inRegion) return { load: true, consent: null, banner: false };
  // In region, Do Not Track counts as a decline too. Outside it, DNT changes
  // nothing: only GPC carries legal weight there.
  if (optOut) return none(false);
  // In region with no choice: no tag until the visitor accepts.
  return none(true);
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

const TAG_SELECTOR = 'script[src^="https://www.clarity.ms/tag/"]';

/** True when the Clarity tag is already on the page. */
export function clarityLoaded(doc) {
  return Boolean(doc.querySelector(TAG_SELECTOR));
}

/**
 * Loads the Clarity tag once. A grant goes in the queue first, so Clarity
 * starts in that mode before it records anything. Call it only when the
 * visitor may be tracked: the tag itself sets cookies.
 * @param {'granted' | null} consent
 */
export function loadClarity(win, doc, consent) {
  if (consent) sendClarityConsent(win, consent);
  else clarityStub(win);
  if (clarityLoaded(doc)) return false;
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
 * Sets a choice on this page. Accept loads the tag now (consent granted
 * first) or grants consent to a tag already running. Decline tells a running
 * tag to stop, never loads one, and removes the Clarity cookies. A tag cannot
 * unload mid-page, so after a decline it is gone from the next page on.
 */
export function setChoice(win, doc, value) {
  if (value === 'granted') {
    loadClarity(win, doc, 'granted');
    return;
  }
  if (clarityLoaded(doc)) sendClarityConsent(win, 'denied');
  clearClarityCookies(doc, win.location.hostname);
}

/**
 * Applies a visitor's choice: stores it and sets it on this page. While GPC
 * is on, Accept is refused: nothing is stored, loaded or sent, and the
 * function returns false.
 * @returns {boolean} whether the choice was applied.
 */
export function applyChoice(win, doc, value) {
  if (value === 'granted' && acceptBlocked(win.navigator)) return false;
  writeChoice(win.localStorage, value);
  setChoice(win, doc, value);
  return true;
}

/**
 * Page start: decides the plan, then loads Clarity only if the plan allows.
 * @returns {{ load: boolean, consent: 'granted' | 'denied' | null, banner: boolean }}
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
  if (plan.load) loadClarity(win, doc, plan.consent === 'granted' ? 'granted' : null);
  return plan;
}
