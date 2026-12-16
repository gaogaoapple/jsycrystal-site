// Same-tab attribution for the public JSY forms. Never read buyer input.
const FIRST = 'jsy.first.v1';
const PENDING = 'jsy.pending.v1';
const campaignKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
const clickKeys = ['gclid', 'gbraid', 'wbraid'];
const path = location.pathname;
const isThankYou = /^\/thank-you\/?$/.test(path);

function read(key) {
  try { return JSON.parse(sessionStorage.getItem(key)); } catch { return null; }
}
function write(key, value) {
  try {
    if (value === null) sessionStorage.removeItem(key);
    else sessionStorage.setItem(key, JSON.stringify(value));
  } catch { /* Storage blocked: preserve the form and skip unverifiable leads. */ }
}

// Only allow campaign parameters. Omit query strings, fragments and credentials
// from page/referrer fields, including the URLs sent to analytics.
function referrer() {
  try {
    const u = new URL(document.referrer);
    if (u.protocol === 'https:' || u.protocol === 'http:') {
      return u.origin + (u.origin === location.origin ? u.pathname : '/');
    }
  } catch { /* No HTTP referrer. */ }
  return '';
}
function tags() {
  const params = new URLSearchParams(location.search);
  const fields = {};
  for (const key of campaignKeys) {
    const value = (params.get(key) || '').trim();
    fields[key] = /[@<>\u0000-\u001f]|%40/i.test(value) ? '' : value.slice(0, 150);
  }
  for (const key of clickKeys) {
    const value = params.get(key) || '';
    fields[key] = /^[a-zA-Z0-9._~-]{1,512}$/.test(value) ? value : '';
  }
  return fields;
}
function channel(info) {
  if (clickKeys.some(key => info[key])) return 'Google Ads (click ID)';
  const source = info.utm_source.toLowerCase();
  const medium = info.utm_medium.toLowerCase();
  const google = /^(google|googleads|google_ads|adwords)$/.test(source);
  if (google && /^(cpc|ppc|paid|paidsearch|paid_search|display|cpm)$/.test(medium)) {
    return 'Google Ads (UTM)';
  }
  if (google && medium === 'organic') return 'Google organic (UTM)';
  if (source || medium) return [source, medium].filter(Boolean).join(' / ') + ' (UTM)';
  if (!info.referrer) return 'Direct / unknown';
  const host = new URL(info.referrer).hostname;
  if (/^(?:www\.)?google\.(?:com|[a-z]{2}|(?:co|com)\.[a-z]{2})$/.test(host)) {
    return 'Google search (likely organic)';
  }
  if (/^(?:www\.)?(?:jsycrystal\.com|formsubmit\.co)$/.test(host)) return 'Unknown';
  return 'Referral';
}
const current = tags();
const from = referrer();
let first = read(FIRST);
if (!first || typeof first.landing_page !== 'string') {
  first = { ...current, landing_page: path, referrer: from };
  first.traffic_source = channel(first);
  write(FIRST, first);
}

function formSubmit(form) {
  if (!(form instanceof HTMLFormElement) || form.method !== 'post') return false;
  try { return new URL(form.action).origin === 'https://formsubmit.co'; }
  catch { return false; }
}
function newId() {
  return crypto.randomUUID ? crypto.randomUUID() :
    Array.from(crypto.getRandomValues(new Uint8Array(16)), n => n.toString(16).padStart(2, '0')).join('');
}

// Plain names are intentional: FormSubmit reserves underscore-prefixed controls.
function stamp(form, submitting = false) {
  if (!formSubmit(form)) return;
  const fields = {
    traffic_source: first.traffic_source, landing_page: first.landing_page,
    submit_page: location.pathname, referrer: first.referrer,
  };
  for (const key of [...campaignKeys, ...clickKeys]) fields[key] = first[key] || '';
  if (submitting) fields.inquiry_id = newId();
  const fragment = document.createDocumentFragment();
  for (const [key, value] of Object.entries(fields)) {
    let input = form.querySelector('input[type="hidden"][name="' + key + '"]');
    if (!input) {
      input = document.createElement('input');
      input.type = 'hidden';
      input.name = key;
      fragment.appendChild(input);
    }
    if (input.value !== value) input.value = value;
  }
  if (fragment.childNodes.length) form.appendChild(fragment);
  return fields.inquiry_id;
}

function scan(node) {
  if (node.nodeType !== 1) return;
  if (node.matches('form')) stamp(node);
  else if (node.firstElementChild) node.querySelectorAll('form').forEach(form => stamp(form));
}
scan(document.documentElement);
new MutationObserver(records => {
  for (const record of records) {
    if (record.type === 'attributes') stamp(record.target);
    else record.addedNodes.forEach(scan);
  }
}).observe(document.documentElement, {
  subtree: true, childList: true, attributes: true, attributeFilter: ['action', 'method'],
});

// Browser validation precedes submit. Only arm after an uncancelled form is
// serialized for navigation. Merely inspecting FormData must not create a lead.
const submissions = new WeakMap();
document.addEventListener('submit', event => {
  const form = event.target;
  const id = stamp(form, true);
  if (!id) return;
  if (!('FormDataEvent' in window)) {
    // Older WebKit: check cancellation only after all submit handlers ran.
    window.addEventListener('submit', last => {
      if (last === event && !last.defaultPrevented && !form.querySelector('[name="_honey"]')?.value) {
        write(PENDING, { id, time: Date.now() });
      }
    }, { once: true });
    return;
  }
  submissions.set(form, { event, id });
  setTimeout(() => submissions.delete(form), 0);
}, true);
document.addEventListener('formdata', event => {
  const item = submissions.get(event.target);
  if (!item || item.event.defaultPrevented || item.event.eventPhase !== 0) return;
  if (event.formData.get('inquiry_id') !== item.id || event.formData.get('_honey')) return;
  submissions.delete(event.target);
  write(PENDING, { id: item.id, time: Date.now() });
}, true);

const pending = read(PENDING);
write(PENDING, null);
window.addEventListener('pageshow', event => {
  if (event.persisted) write(PENDING, null);
});

// Configure Google only when a real destination is available. Attribution
// above remains functional even if the tag, config, or network is unavailable.
function configure(settings) {
  const ga = /^G-(?!X+$)[A-Z0-9]{6,16}$/.test(settings.GA4_MEASUREMENT_ID) ? settings.GA4_MEASUREMENT_ID : '';
  const ads = /^AW-[1-9]\d{5,14}$/.test(settings.GOOGLE_ADS_ID) ? settings.GOOGLE_ADS_ID : '';
  if (!ga && !ads) return;
  const formLabel = settings.GOOGLE_ADS_FORM_LABEL;
  const contactLabel = settings.GOOGLE_ADS_CONTACT_LABEL;
  const page = new URL(location.origin);
  page.pathname = path;
  for (const [key, value] of Object.entries(current)) if (value) page.searchParams.set(key, value);
  const context = { page_location: page.href, page_referrer: from };
  if (isThankYou && /^https?:\/\/(?:www\.)?formsubmit\.co\//i.test(from)) context.ignore_referrer = true;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
  }
  for (const target of [ga, ads]) if (target) window.gtag('config', target, { ...context });
  if (!document.querySelector('script[src^="https://www.googletagmanager.com/gtag/js"]')) {
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + (ga || ads);
    document.head.appendChild(script);
  }
  return (name, id) => {
    const props = { page_path: path };
    if (ga) window.gtag('event', name, { ...props, send_to: ga });
    const label = id ? formLabel : contactLabel;
    if (!ads || !label || !/^[A-Za-z0-9_-]+$/.test(label)) return;
    if (!id && contactLabel === formLabel) return;
    if (id) props.transaction_id = id;
    else props.contact_method = name;
    window.gtag('event', 'conversion', { ...props, send_to: ads + '/' + label });
  };
}
const ready = import('./jsy-tracking-config.js').then(configure).catch(() => undefined);
function track(name, id) {
  ready.then(send => send?.(name, id)).catch(() => {});
}
if (isThankYou && pending?.id && Date.now() >= pending.time && Date.now() - pending.time < 30 * 60 * 1000) {
  track('generate_lead', pending.id);
}

document.addEventListener('click', event => {
  const link = event.target.closest?.('a[href]');
  if (!link) return;
  let url;
  try { url = new URL(link.href); } catch { return; }
  if (url.protocol === 'mailto:' && url.pathname.toLowerCase() === 'marketing@jsycrystal.com') {
    track('click_email');
  } else if (url.origin === 'https://wa.me' && /^\/8613688980405\/?$/.test(url.pathname)) {
    track('click_whatsapp');
  }
}, true);
