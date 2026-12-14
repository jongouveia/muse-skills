import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  STORAGE_KEY,
  acceptBlocked,
  applyChoice,
  clearClarityCookies,
  consentPlan,
  effectiveChoice,
  inConsentRegion,
  isConsentTimeZone,
  loadClarity,
  setChoice,
  regionForCountry,
  startConsent,
} from '../src/lib/consent.js';

test('EEA, UK and Swiss countries are in region; others are not', () => {
  for (const code of ['DE', 'FR', 'IE', 'IS', 'LI', 'NO', 'GB', 'CH', 'RE', 'de']) {
    assert.equal(regionForCountry(code), 'eea', code);
  }
  for (const code of ['US', 'CA', 'BR', 'IN', 'TR', 'RU', 'JP']) {
    assert.equal(regionForCountry(code), 'other', code);
  }
});

test('unknown, Tor and missing countries give no region; known ones do', () => {
  assert.equal(regionForCountry('CH'), 'eea');
  for (const code of ['XX', 'T1', '', undefined, null, 'USA']) {
    assert.equal(regionForCountry(code), null, String(code));
  }
});

test('time zone fallback covers Europe and the four Atlantic zones', () => {
  for (const tz of ['Europe/Berlin', 'Europe/London', 'Europe/Zurich', 'Atlantic/Reykjavik', 'Atlantic/Canary', 'Atlantic/Madeira', 'Atlantic/Azores']) {
    assert.equal(isConsentTimeZone(tz), true, tz);
  }
  for (const tz of ['America/New_York', 'Asia/Tokyo', 'Atlantic/Bermuda', 'UTC', undefined]) {
    assert.equal(isConsentTimeZone(tz), false, String(tz));
  }
});

test('the geo region wins over the time zone', () => {
  assert.equal(inConsentRegion({ region: 'eea', timeZone: 'America/New_York' }), true);
  assert.equal(inConsentRegion({ region: 'other', timeZone: 'Europe/Paris' }), false);
  assert.equal(inConsentRegion({ region: undefined, timeZone: 'Europe/Paris' }), true);
  assert.equal(inConsentRegion({ region: undefined, timeZone: 'America/Chicago' }), false);
});

test('consent plan', () => {
  assert.deepEqual(consentPlan({ inRegion: false, choice: null, optOut: false }), { load: true, consent: null, banner: false });
  assert.deepEqual(consentPlan({ inRegion: false, choice: null, optOut: true }), { load: true, consent: null, banner: false });
  assert.deepEqual(consentPlan({ inRegion: true, choice: null, optOut: false }), { load: false, consent: 'denied', banner: true });
  assert.deepEqual(consentPlan({ inRegion: true, choice: null, optOut: true }), { load: false, consent: 'denied', banner: false });
  assert.deepEqual(consentPlan({ inRegion: true, choice: 'granted', optOut: false }), { load: true, consent: 'granted', banner: false });
  assert.deepEqual(consentPlan({ inRegion: true, choice: 'denied', optOut: false }), { load: false, consent: 'denied', banner: false });
  assert.deepEqual(consentPlan({ inRegion: false, choice: 'denied', optOut: false }), { load: false, consent: 'denied', banner: false });
});

function fakePage({ region, choice, gpc = false, cookie = '' } = {}) {
  const appended = [];
  const store = new Map(choice ? [[STORAGE_KEY, choice]] : []);
  const cookieWrites = [];
  const doc = {
    documentElement: { dataset: region ? { consentRegion: region } : {} },
    head: { appendChild: (el) => appended.push(el) },
    createElement: () => ({}),
    querySelector: () => (appended.length ? appended[0] : null),
    get cookie() { return cookie; },
    set cookie(value) { cookieWrites.push(value); },
  };
  const win = {
    localStorage: { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) },
    navigator: { globalPrivacyControl: gpc },
    location: { hostname: 'museskills.dev' },
  };
  // Records what is in Clarity's queue at the moment the tag is appended.
  doc.head.appendChild = (el) => { el.queueAtLoad = [...(win.clarity?.q ?? [])].map((a) => [...a]); appended.push(el); };
  return { win, doc, appended, store, cookieWrites };
}

const denied = ['consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' }];
const granted = ['consentv2', { ad_Storage: 'granted', analytics_Storage: 'granted' }];

test('in region with no choice: no Clarity tag, nothing queued, banner shown', () => {
  const page = fakePage({ region: 'eea' });
  const plan = startConsent(page.win, page.doc);
  assert.equal(plan.banner, true);
  assert.equal(plan.load, false);
  assert.equal(page.appended.length, 0);
  assert.equal(page.win.clarity, undefined);
});

test('in region with no choice by time zone (no region attribute): no Clarity tag', () => {
  const page = fakePage({});
  const realIntl = globalThis.Intl;
  globalThis.Intl = { DateTimeFormat: () => ({ resolvedOptions: () => ({ timeZone: 'Europe/Berlin' }) }) };
  try {
    const plan = startConsent(page.win, page.doc);
    assert.equal(plan.banner, true);
  } finally {
    globalThis.Intl = realIntl;
  }
  assert.equal(page.appended.length, 0);
});

test('in region, Accept loads the tag once with consent granted queued first', () => {
  const page = fakePage({ region: 'eea' });
  startConsent(page.win, page.doc);
  assert.equal(applyChoice(page.win, page.doc, 'granted'), true);
  assert.equal(page.appended.length, 1);
  assert.equal(page.appended[0].src, 'https://www.clarity.ms/tag/zsiakkz8ao');
  assert.deepEqual(page.appended[0].queueAtLoad, [granted]);
  applyChoice(page.win, page.doc, 'granted');
  assert.equal(page.appended.length, 1);
});

test('in region, Decline loads nothing and queues nothing', () => {
  const page = fakePage({ region: 'eea' });
  startConsent(page.win, page.doc);
  applyChoice(page.win, page.doc, 'denied');
  assert.equal(page.appended.length, 0);
  assert.equal(page.win.clarity, undefined);
});

for (const region of ['eea', 'other']) {
  test(`${region}: a stored decline loads no tag`, () => {
    const page = fakePage({ region, choice: 'denied', cookie: '_clck=abc' });
    const plan = startConsent(page.win, page.doc);
    assert.equal(plan.banner, false);
    assert.equal(page.appended.length, 0);
    assert.ok(page.cookieWrites.includes('_clck=; Max-Age=0; path=/'));
  });
}

test('in region with Do Not Track: no tag, no banner', () => {
  const page = fakePage({ region: 'eea' });
  page.win.navigator.doNotTrack = '1';
  const plan = startConsent(page.win, page.doc);
  assert.equal(plan.banner, false);
  assert.equal(page.appended.length, 0);
});

test('a grant from another tab loads the tag; a decline from another tab loads nothing', () => {
  const page = fakePage({ region: 'eea' });
  startConsent(page.win, page.doc);
  setChoice(page.win, page.doc, 'denied');
  assert.equal(page.appended.length, 0);
  setChoice(page.win, page.doc, 'granted');
  assert.equal(page.appended.length, 1);
  assert.deepEqual(page.appended[0].queueAtLoad, [granted]);
});

test('out of region: tag loads with no consent call and no banner', () => {
  const page = fakePage({ region: 'other' });
  const plan = startConsent(page.win, page.doc);
  assert.equal(plan.banner, false);
  assert.equal(page.appended.length, 1);
  assert.deepEqual(page.appended[0].queueAtLoad, []);
});

test('in region with GPC: no tag, no banner', () => {
  const page = fakePage({ region: 'eea', gpc: true });
  const plan = startConsent(page.win, page.doc);
  assert.equal(plan.banner, false);
  assert.equal(page.appended.length, 0);
});

test('stored grant sends consent granted before the tag loads', () => {
  const page = fakePage({ region: 'eea', choice: 'granted' });
  startConsent(page.win, page.doc);
  assert.deepEqual(page.appended[0].queueAtLoad, [granted]);
});

test('the tag loads once', () => {
  const page = fakePage({ region: 'other' });
  assert.equal(loadClarity(page.win, page.doc, null), true);
  assert.equal(loadClarity(page.win, page.doc, null), false);
  assert.equal(page.appended.length, 1);
});

test('accept stores the choice and grants consent', () => {
  const page = fakePage({ region: 'eea' });
  startConsent(page.win, page.doc);
  applyChoice(page.win, page.doc, 'granted');
  assert.equal(page.store.get(STORAGE_KEY), 'granted');
  assert.deepEqual([...page.win.clarity.q.at(-1)], granted);
});

test('out of region, Accept grants consent to the running tag', () => {
  const page = fakePage({ region: 'other' });
  startConsent(page.win, page.doc);
  applyChoice(page.win, page.doc, 'granted');
  assert.equal(page.appended.length, 1);
  assert.deepEqual([...page.win.clarity.q.at(-1)], granted);
});

test('decline on a page where Clarity runs stores the choice, denies consent and clears Clarity cookies', () => {
  const page = fakePage({ region: 'other', cookie: '_clck=abc; theme=x; _clsk=def' });
  startConsent(page.win, page.doc);
  page.cookieWrites.length = 0;
  applyChoice(page.win, page.doc, 'denied');
  assert.equal(page.store.get(STORAGE_KEY), 'denied');
  assert.deepEqual([...page.win.clarity.q.at(-1)], denied);
  assert.ok(page.cookieWrites.includes('_clck=; Max-Age=0; path=/; domain=.museskills.dev'));
  assert.ok(page.cookieWrites.includes('_clsk=; Max-Age=0; path=/'));
  assert.ok(!page.cookieWrites.some((c) => c.startsWith('theme=')));
});

test('clearClarityCookies clears only _clck and _clsk', () => {
  const writes = [];
  clearClarityCookies({ set cookie(v) { writes.push(v); }, get cookie() { return 'a=1; _clsk=2'; } }, 'www.museskills.dev');
  assert.deepEqual(writes, [
    '_clsk=; Max-Age=0; path=/',
    '_clsk=; Max-Age=0; path=/; domain=www.museskills.dev',
    '_clsk=; Max-Age=0; path=/; domain=.museskills.dev',
  ]);
});

test('GPC outside the region counts as a decline; DNT alone does not', () => {
  assert.deepEqual(consentPlan({ inRegion: false, choice: null, optOut: true, gpc: true }), { load: false, consent: 'denied', banner: false });
  assert.deepEqual(consentPlan({ inRegion: false, choice: null, optOut: true, gpc: false }), { load: true, consent: null, banner: false });
  assert.deepEqual(consentPlan({ inRegion: true, choice: null, optOut: true, gpc: true }), { load: false, consent: 'denied', banner: false });
});

test('GPC wins over a stored accept in and out of region', () => {
  for (const inRegion of [true, false]) {
    assert.deepEqual(consentPlan({ inRegion, choice: 'granted', optOut: true, gpc: true }), { load: false, consent: 'denied', banner: false });
    assert.deepEqual(consentPlan({ inRegion, choice: 'denied', optOut: true, gpc: true }), { load: false, consent: 'denied', banner: false });
  }
});

test('without GPC a stored accept still wins over Do Not Track', () => {
  assert.deepEqual(consentPlan({ inRegion: true, choice: 'granted', optOut: true, gpc: false }), { load: true, consent: 'granted', banner: false });
});

test('out of region with GPC: no tag, cookies cleared, no banner', () => {
  const page = fakePage({ region: 'other', gpc: true, cookie: '_clck=abc; _clsk=def' });
  const plan = startConsent(page.win, page.doc);
  assert.equal(plan.banner, false);
  assert.equal(page.appended.length, 0);
  assert.ok(page.cookieWrites.includes('_clck=; Max-Age=0; path=/; domain=.museskills.dev'));
  assert.ok(page.cookieWrites.includes('_clsk=; Max-Age=0; path=/'));
});

test('out of region with Do Not Track only: Clarity as before', () => {
  const page = fakePage({ region: 'other', cookie: '_clck=abc' });
  page.win.navigator.doNotTrack = '1';
  const plan = startConsent(page.win, page.doc);
  assert.equal(plan.banner, false);
  assert.deepEqual(page.appended[0].queueAtLoad, []);
  assert.deepEqual(page.cookieWrites, []);
});

for (const region of ['eea', 'other']) {
  test(`${region}: GPC after an earlier accept loads no tag and deletes the Clarity cookies`, () => {
    const page = fakePage({ region, gpc: true, choice: 'granted', cookie: '_clck=abc; _clsk=def' });
    const plan = startConsent(page.win, page.doc);
    assert.equal(plan.banner, false);
    assert.equal(page.appended.length, 0);
    assert.ok(page.cookieWrites.includes('_clck=; Max-Age=0; path=/; domain=.museskills.dev'));
    assert.ok(page.cookieWrites.includes('_clsk=; Max-Age=0; path=/; domain=.museskills.dev'));
  });
}

test('while GPC is on, Accept is refused: nothing stored, no grant sent', () => {
  const page = fakePage({ region: 'eea', gpc: true });
  startConsent(page.win, page.doc);
  assert.equal(applyChoice(page.win, page.doc, 'granted'), false);
  assert.equal(page.store.get(STORAGE_KEY), undefined);
  assert.equal(page.appended.length, 0);
  assert.equal(page.win.clarity, undefined);
  assert.ok(acceptBlocked(page.win.navigator));
});

test('while GPC is on, Decline still applies', () => {
  const page = fakePage({ region: 'other', gpc: true });
  startConsent(page.win, page.doc);
  assert.equal(applyChoice(page.win, page.doc, 'denied'), true);
  assert.equal(page.store.get(STORAGE_KEY), 'denied');
});

test('without GPC, Accept applies', () => {
  const page = fakePage({ region: 'eea' });
  startConsent(page.win, page.doc);
  assert.equal(applyChoice(page.win, page.doc, 'granted'), true);
  assert.equal(acceptBlocked(page.win.navigator), false);
});

test('a grant from another tab stays denied while GPC is on', () => {
  assert.equal(effectiveChoice({ globalPrivacyControl: true }, 'granted'), 'denied');
  assert.equal(effectiveChoice({ globalPrivacyControl: true }, 'denied'), 'denied');
  assert.equal(effectiveChoice({}, 'granted'), 'granted');
  assert.equal(effectiveChoice({}, null), null);
});
