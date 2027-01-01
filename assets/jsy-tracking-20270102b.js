// Same-tab attribution for the public JSY forms. No buyer input in storage or analytics.
const FIRST = 'jsy.first.v1';
const PENDING = 'jsy.pending.v2';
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
function aiSource(value) {
  const host = (value || '').trim().toLowerCase().replace(/^https?:\/\//,'').split('/')[0].replace(/\.$/,'');
  const vendors = [
    ['ChatGPT', ['chatgpt.com','chat.openai.com','chatgpt']],
    ['Perplexity', ['perplexity.ai','perplexity']],
    ['Claude', ['claude.ai','claude']],
    ['Copilot', ['copilot.microsoft.com','copilot']],
    ['Gemini', ['gemini.google.com','gemini']]
  ];
  for (const [name, domains] of vendors) {
    if (domains.some(d => host === d || (d.includes('.') && host.endsWith('.' + d)))) {
      return 'AI Assistant (' + name + ')';
    }
  }
  return '';
}

function channel(info) {
  if (clickKeys.some(key => info[key])) return 'Google Ads (click ID)';
  const source = info.utm_source.toLowerCase();
  const medium = info.utm_medium.toLowerCase();
  const ai = aiSource(source);
  if (ai) return ai;
  const google = /^(google|googleads|google_ads|adwords)$/.test(source);
  if (google && /^(cpc|ppc|paid|paidsearch|paid_search|display|cpm)$/.test(medium)) {
    return 'Google Ads (UTM)';
  }
  if (google && medium === 'organic') return 'Google organic (UTM)';
  if (source || medium) return [source, medium].filter(Boolean).join(' / ') + ' (UTM)';
  if (!info.referrer) return 'Direct / unknown';
  const host = new URL(info.referrer).hostname;
  if (aiSource(host)) return aiSource(host);
  if (/^(?:www\.)?google\.(?:com|[a-z]{2}|(?:co|com)\.[a-z]{2})$/.test(host)) {
    return 'Google search (likely organic)';
  }
  if (/^(?:www\.)?jsycrystal\.com$|^api\.web3forms\.com$/.test(host)) return 'Unknown';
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
  try { return form.action === 'https://api.web3forms.com/submit'; }
  catch { return false; }
}
function newId() {
  return crypto.randomUUID ? crypto.randomUUID() :
    Array.from(crypto.getRandomValues(new Uint8Array(16)), n => n.toString(16).padStart(2, '0')).join('');
}

function stamp(form, submitting = false) {
  if (!formSubmit(form)) return;
  watchForm(form);
  alternatives(form);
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
// Observe both static forms and forms mounted by the product renderer.
// Count each interaction once per page. No form values or raw URLs go to GA.
const reported = new Set();
function signal(name) {
  if (reported.has(name)) return;
  reported.add(name);
  ready.then(() => {
    if (typeof window.gtag !== 'function') return;
    import('./jsy-tracking-config.js').then(({ GA4_MEASUREMENT_ID: ga }) => {
      if (/^G-(?!X+$)[A-Z0-9]{6,16}$/.test(ga)) {
        window.gtag('event', name, { send_to: ga, page_path: path,
          page_location: location.origin + path, page_referrer: '', brief_version: '20270102b' });
      }
    }).catch(() => {});
  }).catch(() => {});
}
const visibility = typeof IntersectionObserver === 'function' ? new IntersectionObserver(entries => {
  if (entries.some(entry => entry.isIntersecting && entry.target.isConnected)) {
    signal('quote_form_view');
    visibility.disconnect();
  }
}, {threshold: 0.5}) : null;
function watchForm(form) {
  const email = form.querySelector('input[type="email"]');
  if (email && !reported.has('quote_form_view')) visibility?.observe(email);
}
document.addEventListener('click', event => {
  const a = event.target.closest?.('a[href]');
  if (!a || a.origin !== location.origin) return;
  if (['#jsy-quick-quote','#inquiry-form','#inquiry'].includes(a.hash) || /^\/inquiry\/?$/.test(a.pathname)) {
    signal('quote_cta_click');
    const menu = a.closest('details.jsx-mnav');
    if (menu) menu.open = false;
  }
}, true);
document.addEventListener('input', event => {
  if (event.isTrusted && formSubmit(event.target.form) && event.target.matches('textarea,input,select')) {
    signal('quote_form_started');
  }
}, true);
function checkDepth() {
  const height = document.documentElement.scrollHeight;
  if (window.scrollY > 0 && height > window.innerHeight && window.scrollY + window.innerHeight >= height / 2) {
    signal('quote_page_halfway');
    window.removeEventListener('scroll',checkDepth);
  }
}
if (!isThankYou) window.addEventListener('scroll',checkDepth,{passive:true});

scan(document.documentElement);
new MutationObserver(records => {
  for (const record of records) {
    if (record.type === 'attributes') stamp(record.target);
    else record.addedNodes.forEach(scan);
  }
}).observe(document.documentElement, {
  subtree: true, childList: true, attributes: true, attributeFilter: ['action', 'method'],
});

// Keep buyer text in the form. Only serialize it for delivery or explicit copy/email.
const mailbox = 'marketing@jsycrystal.com';
const busy = new WeakSet();
function draft(form) {
  const lines = [];
  for (const el of form.elements) {
    if (!el.name || el.disabled || ['hidden','submit','button'].includes(el.type) ||
        (['checkbox','radio'].includes(el.type) && !el.checked) || !el.value.trim()) continue;
    lines.push(el.name.replaceAll('_', ' ') + ': ' + el.value.trim());
  }
  lines.push('Product / page: ' + location.origin + path);
  const id = form.querySelector('[name="inquiry_id"]')?.value;
  if (id) lines.push('Reference: ' + id);
  return lines.join('\n\n');
}
function alternatives(form) {
  if (form.querySelector('[data-delivery]')) return;
  const panel = document.createElement('div');
  panel.dataset.delivery = '1';
  panel.style.cssText = 'grid-column:1/-1;min-width:0;overflow-wrap:anywhere;font-size:14px;line-height:1.6;text-align:left';
  panel.innerHTML = '<div role="status" aria-live="polite"></div>' +
    '<button type="button">Email instead</button> &nbsp;·&nbsp; <button type="button">Copy inquiry</button>' +
    '<div hidden><textarea readonly aria-label="Inquiry to copy" rows="5" style="width:100%"></textarea></div>';
  const [mail, copy] = panel.querySelectorAll('button');
  const status = panel.querySelector('[role="status"]');
  const box = panel.querySelector('textarea');
  for (const btn of [mail,copy]) {
    btn.style.cssText = 'display:inline-block;width:auto;min-height:36px;padding:4px 0;background:none;border:none;color:inherit;font:inherit;text-decoration:underline;cursor:pointer';
  }
  function showText(value) {
    box.parentElement.hidden = false;
    box.value = value;
    box.focus();
    box.select();
    status.textContent = 'Copy the text below and email it to ' + mailbox + '.';
  }
  mail.onclick = () => {
    const value = draft(form);
    const href = 'mailto:' + mailbox + '?subject=JSY%20Website%20Inquiry&body=' + encodeURIComponent(value);
    if (href.length > 1900) return showText(value);
    status.textContent = 'Send your draft in your email app. If it did not open, copy your inquiry and email ' + mailbox + '.';
    track('click_email');
    location.href = href;
  };
  copy.onclick = async () => {
    const value = draft(form);
    try {
      await navigator.clipboard.writeText(value);
      box.parentElement.hidden = true;
      status.textContent = 'Copied. Paste into an email to ' + mailbox + ' and send.';
    } catch { showText(value); }
  };
  form.addEventListener('input', () => { box.parentElement.hidden = true; });
  const button = form.querySelector('[type="submit"]');
  if (button) button.after(panel);
  else form.appendChild(panel);
}
document.addEventListener('submit', async event => {
  const form = event.target;
  if (!formSubmit(form) || event.defaultPrevented) return;
  event.preventDefault();
  if (busy.has(form)) return;
  busy.add(form);
  alternatives(form);
  const status = form.querySelector('[data-delivery] [role="status"]');
  const button = form.querySelector('[type="submit"]');
  if (button) button.disabled = true;
  status.textContent = 'Sending your inquiry…';
  let timer;
  try {
    const id = stamp(form, true);
    const fields = Object.fromEntries(new FormData(form));
    if (!id || !fields.access_key || fields.botcheck) throw Error('Invalid form');
    delete fields.redirect; // Redirect locally only after an affirmative API response.
    fields.from_name = 'JSY Website';
    const controller = new AbortController();
    timer = setTimeout(() => controller.abort(), 20000);
    const response = await fetch(form.action, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(fields), signal: controller.signal, credentials: 'omit'
    });
    if (!response.ok || (await response.json()).success !== true) throw Error('Unconfirmed');
    write(PENDING, { id, time: Date.now() });
    status.textContent = 'Inquiry submitted. Thank you!';
    location.assign('/thank-you/');
  } catch {
    busy.delete(form);
    if (button) button.disabled = false;
    status.textContent = 'We could not confirm delivery. Your details are still here. Try again or email ' + mailbox + ' using the options below.';
    status.scrollIntoView?.({block:'nearest'});
    ready.then(send => send?.('quote_delivery_error')).catch(() => {});
  } finally { clearTimeout(timer); }
}, true);
window.addEventListener('pageshow', event => {
  if (!event.persisted) return;
  for (const form of document.forms) if (busy.delete(form)) {
    const button = form.querySelector('[type="submit"]');
    if (button) button.disabled = false;
    form.querySelector('[data-delivery] [role="status"]').textContent = '';
  }
});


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
  if (isThankYou && /^https?:\/\/api\.web3forms\.com\//i.test(from)) context.ignore_referrer = true;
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
    if (name === 'quote_delivery_error' || !ads || !label || !/^[A-Za-z0-9_-]+$/.test(label)) return;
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
