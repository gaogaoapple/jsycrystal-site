/** Static publication entry (2026-11-11b needs-based CTA; no catalog/price promises). Email-first contact (no WhatsApp).
 * STATIC_ROUTES are complete HTML pages: React is NOT loaded there.
 * FormSubmit forms get _next + _captcha=false; honeypot _honey kept if present. */
export const STATIC_ROUTES = new Set([
  '/about/', '/factory/', '/ketang/', '/corporate-gifts/',
  '/choose-gemstone-bracelet-wholesale-supplier/',
  '/importing-crystal-bracelets-from-china/',
  '/gemstone-bracelet-bead-size-guide/',
  '/custom-gemstone-bracelet/', '/thank-you/',
  '/products/strawberry-quartz-crystal-bracelet/',
  '/products/snow-phantom-quartz-crystal-bracelet/',
  '/products/super-seven-crystal-bracelet/',
  '/oem-crystal-bracelet-manufacturer/',
  '/custom-bracelets-for-tour-groups/',
  '/wholesale-crystal-bracelets/',
  '/custom-beaded-bag-charms-keychains/',
  '/birthstone-bracelet-sets/',
  '/tiger-eye-bracelets-wholesale/',
  '/shop/',
  '/d2c-brand-launch/',
  '/blog/',
  '/blog/start-gemstone-bracelet-collection/',
]);
export const FORM_NEXT = 'https://jsycrystal.com/thank-you/';
export const PAGE_ROUTES = new Set([
  '/', ...STATIC_ROUTES, '/contact/', '/custom-gemstone-bracelet/',
  '/how-it-works/', '/inquiry/', '/private-label-jewelry/', '/projects/',
  '/shop/', '/travel-group-gifts/',
  ...['amethyst', 'citrine', 'clear-quartz', 'four-seasons-phantom-quartz',
    'gold-rutilated-quartz', 'golden-obsidian', 'rose-quartz', 'silver-obsidian']
    .map(stone => `/products/${stone}-crystal-bracelet/`),
]);

export function canonicalPath(path) {
  const candidate = path === '/' ? '/' : `${path.replace(/\/+$/, '')}/`;
  return PAGE_ROUTES.has(candidate) ? candidate : null;
}

export function internalPageURL(href, currentHref) {
  try {
    const current = new URL(currentHref);
    const target = new URL(href, current);
    if (target.origin !== current.origin) return null;
    const path = canonicalPath(target.pathname);
    if (!path) return null;
    target.pathname = path;
    return target;
  } catch {
    return null;
  }
}

function ensureHidden(form, name, value) {
  let input = form.querySelector(`input[name="${name}"]`);
  if (!input) {
    input = form.ownerDocument.createElement('input');
    input.type = 'hidden';
    input.name = name;
    form.appendChild(input);
  }
  input.value = value;
}

export function ensureFormFields(root) {
  const forms = [...(root.matches?.('form') ? [root] : []),
    ...(root.querySelectorAll?.('form') ?? [])];
  for (const form of forms) {
    const action = form.getAttribute('action') || '';
    if (!action.includes('formsubmit.co/')) continue;
    ensureHidden(form, '_next', FORM_NEXT);
    ensureHidden(form, '_captcha', 'false');
  }
}


export const FORM_ALIAS = 'https://formsubmit.co/84de44e7c16b22f5baa08c38d60c1461';
export const INTENT_SUBJECTS = {
  catalog: 'Website inquiry – General',
  wholesale: 'Website inquiry – Wholesale',
  corporate: 'Website inquiry – Corporate gifts',
  tour: 'Website inquiry – Tour group',
  travel: 'Website inquiry – Tour group',
  custom: 'Website inquiry – Custom/OEM',
  oem: 'Website inquiry – Custom/OEM',
  'private-label': 'Website inquiry – Private label',
  privatelabel: 'Website inquiry – Private label',
  private_label: 'Website inquiry – Private label',
};

export function subjectFor(path, intent) {
  const key = (intent || '').toLowerCase().trim();
  if (key && INTENT_SUBJECTS[key]) return INTENT_SUBJECTS[key];
  if (/corporate-gifts|company-events/i.test(path)) return INTENT_SUBJECTS.corporate;
  if (/tour-groups|travel-group/i.test(path)) return INTENT_SUBJECTS.tour;
  if (/private-label/i.test(path)) return INTENT_SUBJECTS['private-label'];
  if (/oem-crystal|custom-gemstone/i.test(path)) return INTENT_SUBJECTS.custom;
  if (/wholesale|\/shop\/?/i.test(path)) return INTENT_SUBJECTS.wholesale;
  if (/inquiry|contact/i.test(path)) return 'Website inquiry';
  return 'Website inquiry';
}

function optionalFieldsHTML() {
  return `<div class="jsy-qualify" data-jsy-qualify="1">
<label>Buyer type (optional)<select name="buyer_type">
<option value="">Select…</option>
<option value="shop/boutique">Shop / boutique</option>
<option value="wholesaler/distributor">Wholesaler / distributor</option>
<option value="corporate/event gifts">Corporate / event gifts</option>
<option value="tour/travel group">Tour / travel group</option>
<option value="brand/private label">Brand / private label</option>
<option value="other">Other</option>
</select></label>
<label>Quantity (optional)<select name="quantity_band">
<option value="">Select…</option><option value="trial">Small trial order</option><option value="small-batch">Small batch</option><option value="reorder">Reorder</option><option value="not-sure">Not sure yet</option>
</select></label>
<label>Needed by (optional)<input type="date" name="needed_by"/></label>
<label>Packaging needed (optional)<select name="packaging_needed">
<option value="">Select…</option>
<option value="yes">Yes</option>
<option value="no">No</option>
<option value="not sure">Not sure</option>
</select></label>
</div>`;
}

export function upgradeInquiryForms(doc, win) {
  if (!doc) return;
  const path = (win?.location?.pathname || doc.defaultView?.location?.pathname || '/');
  const intent = (() => {
    try {
      return new URLSearchParams(win?.location?.search || doc.defaultView?.location?.search || '').get('intent') || '';
    } catch { return ''; }
  })();
  const subject = subjectFor(path, intent);
  const forms = [...(doc.querySelectorAll?.('form[action*="formsubmit.co"]') ?? [])];
  for (const form of forms) {
    ensureHidden(form, '_next', FORM_NEXT);
    ensureHidden(form, '_captcha', 'false');
    ensureHidden(form, '_subject', subject);
    ensureHidden(form, '_template', 'table');
    if (!form.querySelector('input[name="_honey"]')) {
      const honey = form.ownerDocument.createElement('input');
      honey.type = 'text';
      honey.name = '_honey';
      honey.tabIndex = -1;
      honey.autocomplete = 'off';
      honey.className = 'jsy-honeypot';
      honey.setAttribute('aria-hidden', 'true');
      form.appendChild(honey);
    }
    // Optional qualification fields. The home quick quote stays at name, email and what you need.
    if (!form.dataset.jsyQuick && !form.querySelector('[data-jsy-qualify], select[name="buyer_type"]')) {
      const wrap = form.ownerDocument.createElement('div');
      wrap.innerHTML = optionalFieldsHTML();
      const block = wrap.firstElementChild;
      const btn = form.querySelector('button[type="submit"], button.jsy-primary');
      if (btn) form.insertBefore(block, btn);
      else form.appendChild(block);
    }
    // Preselect buyer type from intent
    const buyer = form.querySelector('select[name="buyer_type"]');
    if (buyer && intent && !buyer.value) {
      const map = {
        catalog: '',
        wholesale: 'wholesaler/distributor',
        corporate: 'corporate/event gifts',
        tour: 'tour/travel group',
        travel: 'tour/travel group',
        custom: 'brand/private label',
        oem: 'brand/private label',
        'private-label': 'brand/private label',
      };
      if (map[intent]) buyer.value = map[intent];
    }
    if (!form.dataset.jsyQuick && !form.querySelector('select[name="where_sell"]')) {
      const sell = form.ownerDocument.createElement('label');
      sell.innerHTML = 'Where do you sell? (optional)<select name="where_sell"><option value="">Select…</option><option value="store">Store</option><option value="online">Online</option><option value="both">Both</option></select>';
      const btn = form.querySelector('button[type="submit"], button.jsy-primary');
      if (btn) btn.insertAdjacentElement('beforebegin', sell);
      else form.appendChild(sell);
    }
    const homeScope = form.closest('section') || form.parentElement;
    const homeGrid = (() => {
      const host = form.parentElement;
      const inline = host?.getAttribute?.('style') || '';
      return /display\s*:\s*grid/i.test(inline);
    })();
    if (!(homeScope && homeScope.querySelector('.jsy-quote-note'))) {
      const note = form.ownerDocument.createElement('p');
      note.className = 'jsy-quote-note';
      note.textContent = 'To quote quickly, tell us: your shop type and website, the style or stones, quantity, and the ship-to country and date you need it.';
      if (homeGrid) {
        const label = form.querySelector('label');
        if (label) form.insertBefore(note, label);
        else form.appendChild(note);
      } else form.insertAdjacentElement('beforebegin', note);
    }
    // Reply SLA near submit
    if (!form.querySelector('.jsy-reply-sla')) {
      const btn = form.querySelector('button[type="submit"], button.jsy-primary');
      const sla = form.ownerDocument.createElement('p');
      sla.className = 'jsy-reply-sla';
      sla.textContent = 'We reply within 24 business hours';
      if (btn && btn.parentNode) btn.insertAdjacentElement('afterend', sla);
      else form.appendChild(sla);
    }
    // Supporting line near form (needs-based; never promise a catalog or price list)
    const section = form.closest('section, .jsy-short-inquiry, div') || form.parentNode;
    if (section && !form.dataset.jsyQuick) {
      const old = section.querySelector('.jsy-catalog-near, .jsy-need-near');
      const p = old || form.ownerDocument.createElement('p');
      p.className = 'jsy-need-near';
      p.textContent = 'Tell us your quantity, stones, packaging and timeline. We reply within 24 business hours with suggestions and next steps.';
      if (!old) {
        const host = form.parentElement;
        const inline = host?.getAttribute?.('style') || '';
        if (/display\s*:\s*grid/i.test(inline)) {
          const label = form.querySelector('label');
          if (label) form.insertBefore(p, label);
          else form.appendChild(p);
        } else form.insertAdjacentElement('beforebegin', p);
      }
    }
    if (!form.querySelector('a[href="/privacy/"]')) {
      const privacy = form.ownerDocument.createElement('p');
      privacy.className = 'jsy-small';
      privacy.innerHTML = '<a href="/privacy/">Privacy policy</a>';
      const btn = form.querySelector('button[type="submit"], button.jsy-primary');
      if (btn) btn.insertAdjacentElement('afterend', privacy);
      else form.appendChild(privacy);
    }
  }
  // /inquiry/?intent=catalog still works, but is treated as a general inquiry (no catalog wording).
}

export function rewriteCatalogAndPrices(doc) {
  if (!doc || !doc.querySelectorAll) return;
  const quote = 'Pricing depends on quantity, design and packaging; we quote each inquiry.';
  const skip = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'CODE', 'PRE']);
  // Leftover catalog / price-list CTAs and labels
  for (const a of [...doc.querySelectorAll('a')]) {
    const href = a.getAttribute('href') || '';
    const text = (a.textContent || '').replace(/\s+/g, ' ').trim();
    if (/intent=catalog/i.test(href) || /Get Catalog|catalog &(?:amp;)? price|Request our catalog/i.test(text)) {
      a.setAttribute('href', '/inquiry/?intent=custom');
      a.textContent = 'Tell Us What You Need';
      a.classList.remove('jsx-cta-catalog', 'jsy-catalog-link');
      if (a.classList.contains('jsx-cta')) a.classList.add('jsx-cta-need');
      a.removeAttribute('data-jsy-catalog');
      a.setAttribute('data-jsy-need', '1');
      continue;
    }
    if (/^View Full Catalog$/i.test(text) || /^See the full wholesale catalog/i.test(text)) {
      a.textContent = text.toLowerCase().includes('see the full') ? 'See wholesale bracelets →' : 'Browse wholesale';
    } else if (/^(Full )?Catalog$/i.test(text) && /\/shop\/?/i.test(href)) {
      a.textContent = 'Wholesale';
    } else if (/wholesale catalog/i.test(text)) {
      a.textContent = text.replace(/wholesale catalog/ig, 'wholesale bracelets');
    } else if (/^Browse the catalog$/i.test(text)) {
      a.textContent = 'Browse wholesale bracelets';
    } else if (/catalog bracelets/i.test(text)) {
      a.textContent = text.replace(/catalog bracelets/ig, 'existing bracelets');
    } else if (/Back to Catalog/i.test(text)) {
      a.textContent = 'Back to wholesale';
    }
  }
  for (const el of [...doc.querySelectorAll('p, h1, h2, h3, h4, li, span, td, figcaption, small, label, button')]) {
    if (skip.has(el.tagName) || el.closest('script, style')) continue;
    if (el.childElementCount > 0) continue;
    let text = el.textContent || '';
    if (!text) continue;
    let next = text
      .replace(/we'll email you our catalog and price ranges within 24 hours\.?/ig, '')
      .replace(/Leave your email and a short note\. We'll email you our catalog and price ranges within 24 hours\. No PDF download on this page yet\./ig, 'Tell us your quantity, stones, packaging and timeline. We reply within 24 business hours with suggestions and next steps.')
      .replace(/Request our catalog & price ranges/ig, 'Tell us what you need')
      .replace(/Pick stones and styles from our catalog/ig, 'Pick stones and styles from our existing range')
      .replace(/\ba catalog style\b/ig, 'a standard style')
      .replace(/\bCatalog styles\b/g, 'Standard styles')
      .replace(/instead of a price list/ig, 'for your brief')
      .replace(/free product catalog \+ wholesale price list/ig, 'suggestions and next steps')
      .replace(/Receive free catalog \+ price list/ig, 'We reply with suggestions and next steps')
      .replace(/Wholesale from \d+\.\d{2} USD;?/g, quote)
      .replace(/Wholesale range \d+\.\d{2}[–-]\d+\.\d{2} USD by size & bead count/g, quote)
      .replace(/Wholesale: \d+\.\d{2}[–-]\d+\.\d{2} USD/g, 'Wholesale: quoted per inquiry')
      .replace(/From \d+\.\d{2} USD/g, quote)
      .replace(/— \d+\.\d{2} USD per unit \(indicative wholesale\)\.?/g, '. ' + quote)
      .replace(/\s{2,}/g, ' ')
      .trim();
    if (next !== text) el.textContent = next;
  }
  for (const el of [...doc.querySelectorAll('.jsy-price')]) {
    const text = (el.textContent || '').trim();
    if (/From \d|\d+\.\d{2}\s*USD|\$\d/.test(text)) el.textContent = quote;
  }
}

export function ensureNeedCta(doc) {
  if (!doc) return;
  rewriteCatalogAndPrices(doc);
  const sub = doc.getElementById('jsy-subnav');
  if (sub && !sub.querySelector('a[href*="intent=custom"], a.jsy-need-link, a[data-jsy-need]')) {
    const inner = sub.querySelector('.jsy-subnav-inner') || sub;
    const a = doc.createElement('a');
    a.href = '/inquiry/?intent=custom';
    a.textContent = 'Tell Us What You Need';
    a.className = 'jsy-need-link';
    inner.appendChild(a);
  }
  const hd = doc.querySelector('header.jsx-hd .jsx-hd-in, header .jsx-hd-in');
  if (hd && !hd.querySelector('a[href*="/inquiry"]') && !hd.querySelector('a.jsx-cta-need, a[href*="intent=custom"][class*="cta"]')) {
    const primary = hd.querySelector('a.jsx-cta:not(.jsx-cta-need):not(.jsx-cta-catalog)');
    const a = doc.createElement('a');
    a.className = 'jsx-cta jsx-cta-need';
    a.href = '/inquiry/?intent=custom';
    a.textContent = 'Tell Us What You Need';
    if (primary) primary.insertAdjacentElement('beforebegin', a);
    else hd.appendChild(a);
  }
  const reactHeader = doc.querySelector('#root header, header');
  if (reactHeader && !reactHeader.classList.contains('jsx-hd') && !reactHeader.querySelector('a[href*="/inquiry"]') && !reactHeader.querySelector('a[href*="intent=custom"][data-jsy-need], a.jsx-cta-need')) {
    if (!reactHeader.querySelector('a[data-jsy-need]')) {
      const a = doc.createElement('a');
      a.href = '/inquiry/?intent=custom';
      a.textContent = 'Tell Us What You Need';
      a.setAttribute('data-jsy-need', '1');
      a.style.cssText = 'margin-left:12px;font-size:0.85rem;font-weight:600;color:#292524;text-decoration:underline;';
      reactHeader.appendChild(a);
    }
  }
}


const OFFICIAL_WA = '8613688980405';

export function officialContactHTML() {
  return `<ul class="jsy-official-contact" data-jsy-official="1">
<li><a href="mailto:marketing@jsycrystal.com"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"></rect><path d="m3 7 9 7 9-7" fill="none" stroke="currentColor" stroke-width="1.8"></path></svg><span>Email marketing@jsycrystal.com</span></a></li>
<li><a href="https://wa.me/8613688980405" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a8 8 0 0 0-7 11.8L4 20l5.4-1A8 8 0 1 0 12 3z" fill="none" stroke="currentColor" stroke-width="1.8"></path></svg><span>WhatsApp +86 136 8898 0405</span></a></li>
<li><a href="https://www.instagram.com/caoapple451/" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4" fill="none" stroke="currentColor" stroke-width="1.8"></rect><circle cx="12" cy="12" r="3.5" fill="none" stroke="currentColor" stroke-width="1.8"></circle></svg><span>Instagram</span></a></li>
<li><a href="https://www.facebook.com/1407567829101501" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.6l.4-3H13v-2c0-.6.4-1 1-1z" fill="currentColor"></path></svg><span>Facebook</span></a></li>
<li><a href="https://www.linkedin.com/in/cao-apple-76379a403" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="9" width="3.2" height="11" fill="currentColor"></rect><circle cx="5.6" cy="5.5" r="1.6" fill="currentColor"></circle><path d="M10 9h3v1.6c.6-1 1.6-1.8 3.2-1.8 2.4 0 3.8 1.6 3.8 4.4V20h-3.2v-6.2c0-1.4-.5-2.3-1.7-2.3-1.3 0-2.1 1-2.1 2.5V20H10V9z" fill="currentColor"></path></svg><span>LinkedIn</span></a></li>
</ul>`;
}

export function ensureOfficialContact(doc) {
  const list = () => {
    const wrap = doc.createElement('div');
    wrap.innerHTML = officialContactHTML();
    return wrap.firstElementChild;
  };
  const footer = doc.querySelector('footer');
  if (footer && !footer.querySelector('[data-jsy-official]')) {
    const email = footer.querySelector('a[href^="mailto:"]');
    const stack = email && email.closest('.mt-6');
    if (stack) stack.appendChild(list());
    else if (email && email.parentElement) email.parentElement.insertAdjacentElement('afterend', list());
    else footer.appendChild(list());
  }
  const card = doc.querySelector('.jsy-contact-card');
  if (card && !card.querySelector('[data-jsy-official]')) {
    const para = [...card.querySelectorAll('p')].find(p => !p.classList.contains('jsy-eyebrow'));
    if (para) para.insertAdjacentElement('afterend', list());
    else card.appendChild(list());
  }
}

function keepOfficial(el) {
  return !!(el && el.closest && el.closest('[data-jsy-official]'));
}

export function stripWhatsApp(root) {
  if (!root || !root.querySelectorAll) return;
  for (const a of [...(root.querySelectorAll?.('a[href*="wa.me"]') ?? [])]) {
    const href = a.getAttribute('href') || '';
    if (href.includes(OFFICIAL_WA) || keepOfficial(a)) continue;
    a.remove();
  }
  for (const el of [...(root.querySelectorAll?.('.jsy-whatsapp, .jsx-btn-wa, .jsy-phone') ?? [])]) {
    if (keepOfficial(el)) continue;
    el.remove();
  }
  for (const btn of [...(root.querySelectorAll?.('button') ?? [])]) {
    if (keepOfficial(btn)) continue;
    const t = (btn.textContent || '').toLowerCase();
    if (t.includes('whatsapp') || (t.includes('copy') && t.includes('number'))) btn.remove();
  }
  for (const el of [...(root.querySelectorAll?.('label, span, p, h1, h2, h3, li, summary, a') ?? [])]) {
    if (keepOfficial(el)) continue;
    const text = el.textContent || '';
    if (!/whatsapp|wa\.me|8898 0405|136 8898/i.test(text)) continue;
    if (el.childElementCount > 0 && !/whatsapp/i.test(text)) continue;
    if (/whatsapp/i.test(text) && el.childElementCount === 0) {
      el.textContent = text
        .replace(/WhatsApp\s*\/\s*Social Media/gi, 'Other contact')
        .replace(/WhatsApp\s*\/\s*Social/gi, 'Other contact')
        .replace(/Email our team[^\n]*/gi, '')
        .replace(/Chat on WhatsApp Now/gi, '')
        .replace(/Ask Apple on WhatsApp/gi, '')
        .replace(/Email us[^\n]*/gi, '')
        .replace(/Hi,? Apple,? ?/gi, '')
        .replace(/on WhatsApp/gi, '')
        .replace(/WhatsApp/gi, '')
        .replace(/\s{2,}/g, ' ')
        .trim();
      if (!el.textContent) el.remove();
    }
  }
}

function injectHideStyle(doc) {
  if (doc.getElementById('jsy-no-whatsapp-css')) return;
  const style = doc.createElement('style');
  style.id = 'jsy-no-whatsapp-css';
  style.textContent = '.jsy-whatsapp,.jsx-btn-wa,.jsy-phone,a[href*="wa.me"]:not([href*="8613688980405"]){display:none!important}.jsy-official-contact{list-style:none;margin:12px 0 0;padding:0;display:flex;flex-direction:column;gap:6px}.jsy-official-contact a,a[href*="8613688980405"]{display:inline-flex!important;align-items:center;gap:8px;color:inherit;text-decoration:none}.jsy-official-contact svg{width:16px;height:16px;flex:0 0 auto}.jsy-contact-dock{position:fixed;right:12px;bottom:12px;z-index:60;display:flex;gap:8px;flex-wrap:nowrap;justify-content:flex-end;max-width:min(240px,calc(100vw - 24px));transition:opacity .18s ease,visibility .18s ease}.jsy-contact-dock.is-parked{opacity:0;visibility:hidden;pointer-events:none}body{padding-bottom:96px}#inquiry-form,form.jsy-form,button.jsy-primary{scroll-margin-bottom:96px}.jsy-contact-dock .jsy-dock-email,.jsy-contact-dock .jsy-dock-secondary{display:inline-flex;align-items:center;gap:6px;padding:8px 12px;border-radius:999px;text-decoration:none;font-size:.82rem;box-shadow:0 8px 24px #0003;line-height:1.2}.jsy-contact-dock .jsy-dock-email{background:#292524;color:#fff}.jsy-contact-dock .jsy-dock-secondary{background:#fff;color:#1c1917;border:1px solid #e7e5e4}@media(max-width:700px){.jsy-contact-dock{right:8px;bottom:8px;left:auto;max-width:min(210px,calc(100vw - 16px))}body{padding-bottom:84px}}.jsy-honeypot{position:absolute;left:-9999px;height:0;width:0;opacity:0;}.jsy-qualify{display:grid;gap:10px;margin:12px 0;}.jsy-qualify label{display:flex;flex-direction:column;gap:4px;font-size:.9rem;}.jsy-qualify select,.jsy-qualify input[type=date]{padding:8px 10px;border:1px solid #e7e5e4;border-radius:6px;font:inherit;}.jsy-reply-sla{margin:8px 0 0;font-size:.9rem;color:#44403c;font-weight:600;}.jsy-need-near,.jsy-catalog-near{margin:0 0 12px;font-size:.92rem;}.jsy-need-near a,.jsy-catalog-near a{font-weight:600;}.jsx-cta-need,.jsx-cta-catalog{background:#fff!important;color:#1c1917!important;border:1px solid #d6d3d1;}.jsx-cta-need:hover,.jsx-cta-catalog:hover{background:#f5f5f4!important;}@media (max-width:980px){.jsx-hd .jsx-cta-need,.jsx-hd .jsx-cta-catalog{display:none}}';
  doc.head.appendChild(style);
}

function ensureBuyerPathsCss(doc) {
  if (doc.querySelector('link[href*="buyer-paths-20261109.css"]')) return;
  const link = doc.createElement('link');
  link.rel = 'stylesheet';
  link.href = '/assets/buyer-paths-20261109.css';
  doc.head.appendChild(link);
}

export function buyerPathsHTML() {
  return `<section id="jsy-buyer-paths" class="jsy-buyer-paths" aria-labelledby="jsy-buyer-paths-title">
  <div class="jsy-buyer-paths-inner">
    <p class="jsx-eyebrow">Who we work with</p>
    <h2 id="jsy-buyer-paths-title">Two clear paths to work with JSY</h2>
    <p class="jsy-buyer-paths-lead">One partner for both paths: custom programs for end clients, and wholesale plus private label for distributors — beads, tags, boxes and cards from one team.</p>
    <p class="jsy-who-line">Crystal shops, boutiques, gift shops, online stores, and small brands.</p>
    <div class="jsy-buyer-paths-grid">
      <article class="jsy-buyer-card">
        <img src="/media/travel-group-gifts-concept.webp" alt="Natural stone bracelets prepared as travel and tour group gifts" width="640" height="400" loading="lazy" decoding="async">
        <h3>Custom for end clients</h3>
        <p>Tour groups, company gifts and boutique exclusives — natural-stone beads, custom metal charms, logo tags, boxes and cards from one team.</p>
        <ul>
          <li><a href="/travel-group-gifts/">Travel &amp; tour group gifts</a></li>
          <li><a href="/corporate-gifts/">Corporate &amp; annual meeting gifts</a></li>
          <li><a href="/custom-gemstone-bracelet/">Boutique &amp; crystal-shop custom</a></li>
          <li><a href="/oem-crystal-bracelet-manufacturer/">OEM bracelets and custom hardware</a></li>
          <li><a href="/custom-beaded-bag-charms-keychains/">Bag charms &amp; keychains</a></li>
        </ul>
        <div class="jsy-buyer-card-actions">
          <a class="jsx-btn" href="/custom-gemstone-bracelet/">Explore custom</a>
          <a class="jsy-buyer-quote" href="/inquiry/#inquiry-form">Get a quote</a>
        </div>
      </article>
      <article class="jsy-buyer-card">
        <img src="/media/brand-collection-faceted-20261020.webp" alt="Wholesale natural stone beaded bracelets for distributors and private label" width="640" height="400" loading="lazy" decoding="async">
        <h3>Wholesale for distributors</h3>
        <p>Bulk natural-stone bracelets for wholesalers who resell to retailers, with private label packaging and tags from the same one-stop partner.</p>
        <ul>
          <li><a href="/shop/">Wholesale bracelets</a></li>
          <li><a href="/wholesale-crystal-bracelets/">Wholesale bracelets</a></li>
          <li><a href="/tiger-eye-bracelets-wholesale/">Tiger eye bracelets</a></li>
          <li><a href="/custom-beaded-bag-charms-keychains/">Bag charms &amp; keychains</a></li>
          <li><a href="/private-label-jewelry/">Private label &amp; packaging</a></li>
        </ul>
        <div class="jsy-buyer-card-actions">
          <a class="jsx-btn" href="/shop/">Browse wholesale</a>
          <a class="jsy-buyer-quote" href="/inquiry/#inquiry-form">Get a quote</a>
        </div>
      </article>
    </div>
  </div>
</section>`;
}


export function patchBuyerPathsCopy(doc) {
  const lead = doc.querySelector('.jsy-buyer-paths-lead');
  if (lead) lead.textContent = 'One partner for both paths: custom programs for end clients, and wholesale plus private label for distributors — beads, tags, boxes and cards from one team.';
  const cards = doc.querySelectorAll('.jsy-buyer-card > p');
  if (cards[0]) cards[0].textContent = 'Tour groups, company gifts and boutique exclusives — natural-stone beads, custom metal charms, logo tags, boxes and cards from one team.';
  if (cards[1]) cards[1].textContent = 'Bulk natural-stone bracelets for wholesalers who resell to retailers, with private label packaging and tags from the same one-stop partner.';
}


export function ensureBagCharmHomeLinks(doc) {
  const section = doc.getElementById('jsy-buyer-paths');
  if (!section) return;
  const href = '/custom-beaded-bag-charms-keychains/';
  if (section.querySelector(`a[href="${href}"]`)) return;
  const lists = section.querySelectorAll('.jsy-buyer-card ul');
  const label = 'Bag charms & keychains';
  for (const ul of lists) {
    const li = doc.createElement('li');
    const a = doc.createElement('a');
    a.href = href;
    a.textContent = label;
    li.appendChild(a);
    ul.appendChild(li);
  }
}

export function ensureTigerEyeHomeLink(doc) {
  const section = doc.getElementById('jsy-buyer-paths');
  if (!section) return;
  const href = '/tiger-eye-bracelets-wholesale/';
  if (section.querySelector(`a[href="${href}"]`)) return;
  const lists = section.querySelectorAll('.jsy-buyer-card ul');
  const ul = lists[1] || lists[0];
  if (!ul) return;
  const li = doc.createElement('li');
  const a = doc.createElement('a');
  a.href = href;
  a.textContent = 'Tiger eye bracelets';
  li.appendChild(a);
  ul.appendChild(li);
}

export function ensureD2CBrandCard(doc) {
  for (const h3 of [...doc.querySelectorAll('h3')]) {
    if ((h3.textContent || '').replace(/\s+/g, ' ').trim() !== 'Jewelry Brands') continue;
    const box = h3.parentElement;
    if (!box) continue;
    const p = [...box.querySelectorAll('p')].find(el => /brand/i.test(el.textContent || ''));
    if (p) {
      const phrase = 'Small-batch first orders for new brands';
      const raw = (p.textContent || '').replace(/\s+/g, ' ').trim();
      const count = (raw.match(/small-batch first orders for new brands/gi) || []).length;
      if (count !== 1) {
        let text = raw.replace(/(?:\s*small-batch first orders for new brands\.?)+/gi, ' ').replace(/\s+/g, ' ').trim();
        text = text.replace(/\.\s*$/, '');
        const next = text ? text + '. ' + phrase + '.' : phrase + '.';
        if (next !== raw) p.textContent = next;
      }
    }
    const linked = box.closest('a[href="/d2c-brand-launch/"]') || box.querySelector('a[href="/d2c-brand-launch/"]');
    if (!linked && box.parentNode) {
      const a = doc.createElement('a');
      a.href = '/d2c-brand-launch/';
      a.style.cssText = 'text-decoration:none;color:inherit;display:block';
      box.parentNode.insertBefore(a, box);
      a.appendChild(box);
    }
  }
}

export function ensureWhoWeWork(doc) {
  const section = doc.getElementById('jsy-buyer-paths');
  if (!section || section.querySelector('.jsy-who-line')) return;
  const lead = section.querySelector('.jsy-buyer-paths-lead');
  const line = doc.createElement('p');
  line.className = 'jsy-who-line';
  line.textContent = 'Crystal shops, boutiques, gift shops, online stores, and small brands.';
  if (lead) lead.insertAdjacentElement('afterend', line);
  else section.querySelector('.jsy-buyer-paths-inner')?.appendChild(line);
}

export function ensureCollectionFit(doc) {
  const root = doc.getElementById('root') || doc.body;
  const hero = root.querySelector('section.relative, section[class*="min-h"]');
  if (!hero) return;
  let section = doc.getElementById('complete-collection');
  const created = !section;
  if (!section) {
    section = doc.createElement('section');
    section.id = 'complete-collection';
    section.className = 'py-16 bg-white text-stone-900';
  }
  if (!section.querySelector('h2')) {
    section.innerHTML = `<div class="container">
    <p class="text-xs tracking-[0.3em] uppercase mb-3 font-sans" style="color:var(--gold)">Complete your existing collection</p>
    <h2 class="text-3xl md:text-4xl font-light mb-4" style="font-family:'Cormorant Garamond',serif">A bracelet that fits the line you already sell</h2>
    <p class="text-stone-600 font-sans max-w-2xl mb-8 leading-relaxed">We start from what you already sell and develop with you. You need a piece your customers have a reason to buy: a natural stone bracelet that stacks with jewelry you already carry, a set that is ready to give as a gift, or a new style that is recognizably yours on the shelf. A first bracelet can open the work, but it is an opening, not the ceiling. We connect design, natural-stone selection, supply and packaging, so you have another way to sell and a little more room for margin.</p>
    <div class="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
      <figure class="m-0"><img src="/media/products/citrine-crystal-bracelet.webp" alt="Citrine bead bracelet in a warm gold colorway" width="600" height="600" loading="lazy" decoding="async" class="w-full h-auto rounded-xl"><figcaption class="text-xs font-sans text-stone-500 mt-2">Warm gold colorway</figcaption></figure>
      <figure class="m-0"><img src="/media/products/rose-quartz-crystal-bracelet.webp" alt="Rose quartz round bead bracelet" width="600" height="600" loading="lazy" decoding="async" class="w-full h-auto rounded-xl"><figcaption class="text-xs font-sans text-stone-500 mt-2">Round beads</figcaption></figure>
      <figure class="m-0"><img src="/media/products/amethyst-crystal-bracelet.webp" alt="Amethyst bead bracelet in purple" width="600" height="600" loading="lazy" decoding="async" class="w-full h-auto rounded-xl"><figcaption class="text-xs font-sans text-stone-500 mt-2">Purple colorway</figcaption></figure>
    </div>
    <div class="flex flex-wrap gap-4">
      <a href="/d2c-brand-launch/" class="inline-flex items-center bg-stone-900 text-white text-sm px-5 py-3 rounded-md font-sans">Start a brand collection</a>
      <a href="/inquiry/" class="inline-flex items-center border border-stone-300 text-stone-800 text-sm px-5 py-3 rounded-md font-sans">Send an inquiry</a>
    </div>
  </div>`;
  }
  if (created) hero.insertAdjacentElement('afterend', section);
}

export function ensureBuyerPaths(doc) {
  if (doc.getElementById('jsy-buyer-paths')) return;
  ensureBuyerPathsCss(doc);
  const root = doc.getElementById('root') || doc.body;
  const hero = root.querySelector('section.relative, section[class*="min-h"]') || root.querySelector('section');
  const wrap = doc.createElement('div');
  wrap.innerHTML = buyerPathsHTML().trim();
  const section = wrap.firstElementChild;
  if (hero && hero.parentNode) hero.insertAdjacentElement('afterend', section);
  else root.insertAdjacentElement('afterbegin', section);
}

const HERO_LEAD = 'JSY is a natural stone jewelry manufacturer for independent brands and boutiques. We develop custom designs, from the first idea through supply and packaging. Small-batch trial orders welcome.';
const HERO_CTA = 'Send a reference photo or project brief';
const HERO_SCRIM_CSS = '.from-black\\/85{background-color:transparent;background-image:linear-gradient(90deg,rgba(46,28,16,.62) 0%,rgba(46,28,16,.55) 40%,rgba(46,28,16,.28) 54%,rgba(40,24,14,.08) 68%,rgba(40,24,14,0) 82%)!important}@media (max-width:767px){.from-black\\/85{background-image:linear-gradient(180deg,rgba(46,28,16,.34) 0%,rgba(46,28,16,.42) 100%)!important}}section.relative h1,section.relative .max-w-2xl>p.text-white\\/80,section.relative .max-w-2xl>p.text-white\\/50{text-shadow:0 1px 2px rgba(28,16,10,.45)}section.relative .max-w-2xl>p.text-white\\/80{color:#fffaf3}section.relative .max-w-2xl>p.text-white\\/50{color:rgba(255,250,243,.92)}section.relative .max-w-2xl a[href^="/inquiry"]{max-width:100%}section.relative .max-w-2xl a[href^="/inquiry"] button{white-space:normal;height:auto;min-height:3rem;line-height:1.35;text-align:left;max-width:100%}';

function ensureHeroScrim(doc) {
  let style = doc.getElementById('jsy-hero-scrim');
  if (!style) {
    style = doc.createElement('style');
    style.id = 'jsy-hero-scrim';
    doc.head.appendChild(style);
  }
  if (style.textContent !== HERO_SCRIM_CSS) style.textContent = HERO_SCRIM_CSS;
}

function labelHeroInquiry(host, doc) {
  let labeled = false;
  for (const node of [...host.childNodes]) {
    if (node.nodeType === 3 && node.textContent.trim()) {
      node.textContent = labeled ? '' : HERO_CTA;
      labeled = true;
    }
  }
  if (labeled) return;
  const span = [...host.querySelectorAll('span')].find(s => s.childElementCount === 0);
  if (span) span.textContent = HERO_CTA;
  else host.appendChild(doc.createTextNode(HERO_CTA));
}

function rebalanceHomeEntry(doc) {
  if (!doc.getElementById('jsy-entry-css')) {
    const style = doc.createElement('style');
    style.id = 'jsy-entry-css';
    style.textContent = '.jsy-email-strip .jsy-entry{display:flex;flex-wrap:wrap;gap:8px 22px;justify-content:center;align-items:center;width:100%}.jsy-email-strip .jsy-entry a{color:#292524;text-decoration:none}.jsy-email-strip .jsy-entry a.jsy-entry-main{font-weight:700}';
    doc.head.appendChild(style);
  }
  const strip = doc.querySelector('.jsy-email-strip .container') || doc.querySelector('.jsy-email-strip');
  if (strip && !strip.querySelector('a[href="/d2c-brand-launch/"], a[href="/d2c-brand-launch"]')) {
    strip.innerHTML = '<nav class="jsy-entry" aria-label="Choose a path"><a class="jsy-entry-main" href="/d2c-brand-launch/">Start a brand</a><a class="jsy-entry-main" href="/shop/">Shop stones</a><a href="/travel-group-gifts/">Travel groups and retreats</a></nav>';
  }
}

export function patchHomeHeroCopy(doc) {
  ensureHeroScrim(doc);
  rebalanceHomeEntry(doc);
  const hero = doc.querySelector('#root section.relative, #root section[class*="min-h"], section.relative');
  if (hero) {
    const ps = [...hero.querySelectorAll('p')];
    if (ps[0]) ps[0].textContent = 'Ketang, Shanwei, Guangdong · Our factory in Ketang, Shanwei';
    const h1 = hero.querySelector('h1');
    if (h1) {
      h1.innerHTML = 'Natural stone jewelry<br><em class="italic" style="color: var(--gold);">for independent brands and boutique retailers</em>';
    }
    if (ps[1]) ps[1].textContent = HERO_LEAD;
    if (ps[2] && !ps[2].classList.contains('jsy-moq-line')) ps[2].textContent = 'Crystal shops, boutiques and gift stores can order from the same pages.';
    const moq = hero.querySelector('.jsy-moq-line');
    if (moq) moq.remove();
    const img = hero.querySelector('img');
    if (img) img.alt = 'Natural stone beads and finished bracelets';
    for (const a of [...hero.querySelectorAll('a')]) {
      const label = (a.textContent || '').replace(/\s+/g, ' ').trim();
      const href = a.getAttribute('href') || '';
      if (/\/inquiry/i.test(href) || /Submit Your Inquiry|Send a reference photo or project brief/i.test(label)) {
        a.setAttribute('href', '/inquiry/#inquiry-form');
        labelHeroInquiry(a.querySelector('button') || a, doc);
      }
      if (/Explore Custom/i.test(label)) {
        a.setAttribute('href', '/custom-gemstone-bracelet/');
        const host = a.querySelector('button') || a;
        let labeled = false;
        for (const node of [...host.childNodes]) {
          if (node.nodeType === 3 && node.textContent.trim()) {
            node.textContent = labeled ? '' : 'Explore Custom Orders ';
            labeled = true;
          }
        }
        if (!labeled) host.appendChild(doc.createTextNode('Explore Custom Orders'));
      }
    }
    const row = [...hero.querySelectorAll('a')].find(a => /\/inquiry/i.test(a.getAttribute('href') || ''));
    if (row && row.parentElement && !row.parentElement.querySelector('a[href="/d2c-brand-launch/"], a[href="/d2c-brand-launch"]')) {
      const outline = [...hero.querySelectorAll('a')].find(a => /Explore Custom/i.test(a.textContent || ''));
      const brand = doc.createElement('a');
      brand.href = '/d2c-brand-launch/';
      brand.className = outline ? outline.className : row.className;
      const sample = outline && outline.querySelector('button');
      if (sample) {
        const btn = sample.cloneNode(false);
        btn.textContent = 'Start a brand';
        brand.appendChild(btn);
      } else {
        brand.textContent = 'Start a brand';
      }
      row.parentElement.appendChild(brand);
    }
  }

  for (const el of [...doc.querySelectorAll('span')]) {
    if ((el.textContent || '').trim() === 'Years Manufacturing') {
      const card = el.closest('div');
      if (card) card.remove();
    }
  }

  const why = doc.getElementById('why-us');
  if (why) {
    const eye = why.querySelector('p');
    if (eye) eye.textContent = 'Why JSY Crystal';
    const heading = why.querySelector('h2');
    if (heading) heading.textContent = 'Why Choose JSY Crystal Jewelry';
    const cards = [
      ['Based in Ketang', 'We are based in Ketang, Shanwei, Guangdong, a crystal industry cluster. Our production team handles stringing, finishing and packing at our factory in Ketang, Shanwei. '],
      ['Small mixed wholesale orders', 'Small-batch trial orders welcome.'],
      ['Tags and packaging, confirmed by design', 'Logo hang tags, tassels and custom packaging can be made with the finished bracelets. Minimums and feasibility for these custom details are confirmed with the design; we do not publish a separate number.'],
      ['A clear role', 'JSY makes your order in Ketang. You work with one team on the brief, the quote and shipment.'],
    ];
    [...why.querySelectorAll('h3')].forEach((h3, i) => {
      if (!cards[i]) return;
      h3.textContent = cards[i][0];
      const desc = h3.parentElement && h3.parentElement.querySelector('p');
      if (desc) desc.textContent = cards[i][1];
    });
  }

  const about = doc.getElementById('about');
  if (about) {
    const h2 = about.querySelector('h2');
    if (h2) {
      h2.innerHTML = 'Your partner in Ketang<br><em class="italic" style="color: var(--gold);">for finished stone bracelets</em>';
    }
    const bodies = [...about.querySelectorAll('p')].filter(p => (p.className || '').includes('leading-relaxed'));
    const copy = [
      'JSY Crystal Jewelry supplies finished natural-stone bracelets and related packing for shops and wholesale buyers. Our production team handles logo tags and packaging with the bracelets at our factory in Ketang, Shanwei. ',
      'Ketang, Shanwei, Guangdong is a crystal industry cluster with raw material, processing, trading and beading workshops nearby. That is the setting we work in; Our factory is in Ketang, Shanwei, the crystal bead hub.',
    ];
    bodies.slice(0, 2).forEach((para, i) => { para.textContent = copy[i]; });
    const points = [
      'Natural-stone finished bracelets',
      'Based in Ketang, Shanwei, Guangdong',
      'Our factory in Ketang, Shanwei',
      'Small-batch trial orders welcome',
    ];
    const list = about.querySelector('.flex.flex-col') || about.querySelector('[class*="flex-col"]');
    const spans = list ? [...list.querySelectorAll('span')] : [];
    spans.slice(0, 4).forEach((span, i) => { if (points[i]) span.textContent = points[i]; });
    if (!about.querySelector('a[href="/about/"], a[href="/about"]')) {
      const more = doc.createElement('p');
      more.className = 'mt-6';
      const link = doc.createElement('a');
      link.href = '/about/';
      link.textContent = 'Read more about JSY';
      link.style.color = 'var(--gold)';
      link.style.fontWeight = '600';
      more.appendChild(link);
      more.appendChild(doc.createTextNode(' · '));
      const ketang = doc.createElement('a');
      ketang.href = '/ketang/';
      ketang.textContent = 'Our factory in Ketang';
      ketang.style.color = 'var(--gold)';
      ketang.style.fontWeight = '600';
      more.appendChild(ketang);
      if (list && list.parentElement) list.insertAdjacentElement('afterend', more);
      else if (h2) h2.insertAdjacentElement('afterend', more);
    }
  }
}

function onPageInquiryHash(doc) {
  if (doc.getElementById('inquiry-form')) return '#inquiry-form';
  if (doc.getElementById('jsy-quick-quote')) return '#jsy-quick-quote';
  const form = doc.querySelector('form.jsy-form, form[action*="formsubmit.co"]');
  if (!form) return '/inquiry/#inquiry-form';
  if (!form.id) form.id = 'inquiry-form';
  return '#' + form.id;
}

function parkContactDock(doc) {
  const dock = doc.querySelector('nav.jsy-contact-dock');
  const win = doc.defaultView;
  if (!dock || !win || dock.dataset.jsyParkBound) return;
  dock.dataset.jsyParkBound = '1';
  const covers = () => {
    const rect = dock.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return false;
    const points = [
      [rect.left + 6, rect.top + rect.height / 2],
      [rect.right - 6, rect.top + rect.height / 2],
      [rect.left + rect.width / 2, rect.bottom - 4],
    ];
    for (const [x, y] of points) {
      if (x < 0 || y < 0 || x > win.innerWidth || y > win.innerHeight) continue;
      for (const el of doc.elementsFromPoint(x, y)) {
        if (!el || el === dock || dock.contains(el)) continue;
        if (el === doc.body || el === doc.documentElement) continue;
        if (el.closest('form, button, input, textarea, select, .d2c-card, .te-card, .jsx-card, .jsy-primary')) return true;
      }
    }
    return false;
  };
  const watch = () => dock.classList.toggle('is-parked', covers());
  win.addEventListener('scroll', watch, { passive: true });
  win.addEventListener('resize', watch);
  win.setTimeout(watch, 0);
  win.setTimeout(watch, 400);
}

export function ensureEmailDock(doc) {
  let dock = doc.querySelector('nav.jsy-contact-dock');
  if (!dock) {
    dock = doc.createElement('nav');
    dock.className = 'jsy-contact-dock';
    dock.setAttribute('aria-label', 'Quick contact');
    doc.body.appendChild(dock);
  }
  // remove any wa leftovers inside dock
  for (const a of [...dock.querySelectorAll('a[href*="wa.me"], .jsy-whatsapp')]) a.remove();
  if (!dock.querySelector('a[href^="mailto:"]')) {
    const mail = doc.createElement('a');
    mail.className = 'jsy-dock-email';
    mail.href = 'mailto:marketing@jsycrystal.com';
    mail.textContent = 'Email us';
    dock.insertBefore(mail, dock.firstChild);
  }
  if (!dock.querySelector('a[href*="inquiry"], a.jsy-dock-secondary')) {
    const inq = doc.createElement('a');
    inq.className = 'jsy-dock-secondary';
    inq.href = onPageInquiryHash(doc);
    inq.textContent = 'Send inquiry';
    dock.appendChild(inq);
  }
  const inq = dock.querySelector('a.jsy-dock-secondary, a[href*="inquiry"]');
  if (inq) inq.setAttribute('href', onPageInquiryHash(doc));
  parkContactDock(doc);
}

export function patchContactCopy(doc) {
  const root = doc.getElementById('root') || doc.body;
  // Replace Apple-as-contact (not needed to scrub "Apple Cao" on about — path-limited)
  const path = (doc.defaultView?.location?.pathname || '');
  if (!/^\/(contact|inquiry)\/?$/.test(path)) return;
  for (const el of [...root.querySelectorAll('p, h1, h2, h3, span, label, li, div')]) {
    if (el.childElementCount > 2) continue;
    let t = el.textContent || '';
    if (!/Apple|WhatsApp|Start with\s*,|photos in\s*\./i.test(t)) continue;
    // Only rewrite leaf-ish nodes
    if (el.childElementCount === 0) {
      el.textContent = t
        .replace(/Send us a reference photo or a quick message\.\s*/gi, 'Send our team a reference photo or a short brief. ')
        .replace(/Start with\s*,?\s*or send your inquiry here[^.]*/gi, 'Use the form below — no email app needed')
        .replace(/Start with WhatsApp,?\s*or send your inquiry here[^.]*/gi, 'Use the form below — no email app needed')
        .replace(/Your contact\s*[·•]\s*Apple/gi, 'Your contact · JSY Crystal')
        .replace(/You can (?:share|attach|upload) reference photos[^.]*\.?/gi, 'Send reference photos to marketing@jsycrystal.com.')
        .replace(/\bHi,? Apple,?\s*/gi, '')
        .replace(/\s{2,}/g, ' ')
        .trim();
    }
  }
  for (const el of [...root.querySelectorAll('.jsy-eyebrow, p.jsy-eyebrow')]) {
    if (/Apple/i.test(el.textContent || '')) el.textContent = 'Your contact · JSY Crystal';
  }
  // Fix lead paragraph specifically
  const lead = root.querySelector('p.jsy-lead');
  if (lead) {
    lead.textContent = 'Send our team a short brief in the form.';
  }
  const photoLine = 'Send reference photos to marketing@jsycrystal.com.';
  for (const el of [...root.querySelectorAll('p, li')]) {
    if (el.childElementCount) continue;
    const t = el.textContent || '';
    if (/attach reference photos|upload reference photos|photos in the form|share reference photos/i.test(t)) {
      el.textContent = t
        .replace(/You can (?:share|attach|upload) reference photos[^.]*\.?/gi, photoLine)
        .replace(/\s{2,}/g, ' ')
        .trim();
    }
  }
}


export function ensureSubnav(doc) {
  const old = doc.getElementById('jsy-subnav');
  if (old) old.remove();
  return;
  if (doc.getElementById('jsy-subnav')) return;
  const bar = doc.createElement('nav');
  bar.id = 'jsy-subnav';
  bar.className = 'jsy-subnav';
  bar.setAttribute('aria-label', 'Buyer paths');
  bar.innerHTML = `<div class="jsy-subnav-inner">
    <strong>Custom</strong>
    <a href="/travel-group-gifts/">Travel groups</a>
    <a href="/corporate-gifts/">Corporate gifts</a>
    <a href="/custom-gemstone-bracelet/">Boutique custom</a>
    <span class="jsy-subnav-sep" aria-hidden="true">|</span>
    <strong>Wholesale</strong>
    <a href="/shop/">Wholesale</a>
    <a href="/private-label-jewelry/">Private label</a>
    <span class="jsy-subnav-sep" aria-hidden="true">|</span>
    <a href="/inquiry/#inquiry-form">Get a quote</a>
    <a href="/inquiry/?intent=custom">Tell Us What You Need</a>
  </div>`;
  const header = doc.querySelector('header') || doc.querySelector('#root > div > header') || doc.querySelector('#root header');
  if (header && header.parentNode) header.insertAdjacentElement('afterend', bar);
  else {
    const root = doc.getElementById('root');
    if (root) root.insertAdjacentElement('afterbegin', bar);
    else doc.body.insertAdjacentElement('afterbegin', bar);
  }
}

const PRIMARY_NAV = [
  ['/shop/', 'Products'],
  ['/wholesale-crystal-bracelets/', 'Wholesale / B2B'],
  ['/custom-gemstone-bracelet/', 'Custom & OEM'],
  ['/private-label-jewelry/', 'Private Label'],
  ['/d2c-brand-launch/', 'D2C & E-Commerce Brands'],
  ['/custom-beaded-bag-charms-keychains/', 'Bag Charms & Keychains'],
  ['/importing-crystal-bracelets-from-china/', 'Guides'],
];

export function ensurePrimaryNav(doc) {
  const header = doc.querySelector('header');
  if (!header || header.classList.contains('jsx-hd') || header.querySelector('.jsx-nav')) return;
  const desktop = header.querySelector('nav.hidden');
  if (desktop && !desktop.querySelector('a[href="/wholesale-crystal-bracelets/"]')) {
    desktop.innerHTML = PRIMARY_NAV.map(([href, label]) =>
      `<a href="${href}" style="font-size:.85rem;color:#44403c;text-decoration:none;white-space:nowrap">${label}</a>`
    ).join('') + '<a href="/inquiry/" style="background:#292524;color:#fff;text-decoration:none;font-size:.8rem;padding:8px 14px;border-radius:6px;white-space:nowrap">Get a Quote</a>';
    desktop.style.gap = '14px';
    desktop.style.alignItems = 'center';
    desktop.style.flexWrap = 'wrap';
  }
  for (const el of [...header.querySelectorAll('a, button')]) {
    const t = (el.textContent || '').replace(/\s+/g, ' ').trim();
    if (/Submit Your Inquiry/i.test(t)) el.style.setProperty('display', 'none', 'important');
  }
  for (const menu of [...header.querySelectorAll('nav')]) {
    if (menu === desktop || menu.querySelector('a[href="/wholesale-crystal-bracelets/"]')) continue;
    menu.innerHTML = [['/', 'Home'], ...PRIMARY_NAV, ['/inquiry/', 'Get a Quote']].map(([href, label]) =>
      `<a href="${href}" style="display:block;padding:12px 16px;color:#292524;text-decoration:none">${label}</a>`
    ).join('');
  }
}

export function ensureFooterLinks(doc) {
  const footer = doc.querySelector('footer');
  if (!footer || footer.classList.contains('jsx-ft') || footer.querySelector('[data-jsy-foot]')) return;
  const row = doc.createElement('div');
  row.dataset.jsyFoot = '1';
  row.style.cssText = 'max-width:1100px;margin:0 auto;padding:4px 24px 28px;display:flex;flex-wrap:wrap;gap:12px 20px;font-size:.9rem';
  row.innerHTML = [...PRIMARY_NAV, ['/about/', 'About'], ['/ketang/', 'Ketang'], ['/how-it-works/', 'How it works'], ['/inquiry/', 'Get a Quote']].map(([href, label]) =>
    `<a href="${href}" style="color:inherit">${label}</a>`
  ).join('');
  footer.appendChild(row);
}

export function removeCartUI(doc) {
  for (const dialog of [...doc.querySelectorAll('[aria-label="Shopping cart"]')]) {
    const prev = dialog.previousElementSibling;
    if (prev && prev.getAttribute('aria-hidden') === 'true') prev.remove();
    dialog.remove();
  }
  for (const h of [...doc.querySelectorAll('h2')]) {
    if (/^Your Cart/i.test((h.textContent || '').trim())) {
      const box = h.closest('[role="dialog"]') || h.parentElement;
      if (box) box.remove();
    }
  }
}

export function ensureBrandStart(doc) {
  const path = doc.defaultView?.location?.pathname || '/';
  if (path !== '/' && path !== '') return;
  const root = doc.getElementById('root') || doc.body;
  const hero = root.querySelector('section.relative, section[class*="min-h"]');
  if (!hero) return;
  let block = doc.getElementById('jsy-brand-start');
  const created = !block;
  if (!block) {
    block = doc.createElement('section');
    block.id = 'jsy-brand-start';
    block.style.cssText = 'padding:56px 20px;background:#fafaf9;color:#1c1917';
    block.innerHTML = `<div style="max-width:760px;margin:0 auto">
<p style="font-size:.72rem;letter-spacing:.22em;text-transform:uppercase;color:#92600a;margin:0 0 10px">From 0 to 1</p>
<h2 style="font-family:'Cormorant Garamond',serif;font-weight:500;font-size:2rem;margin:0 0 12px">A starter collection for a new brand</h2>
<p style="margin:0 0 12px;line-height:1.55">We work with emerging overseas brands that want private label gemstone bracelets, a custom logo bracelet tag, and a branded jewelry gift box in one small launch. Black onyx, tiger eye and other natural stones. Our production team in Ketang samples the piece, then you scale the reorder.</p>
<p style="margin:0 0 16px;line-height:1.55">We do not send a generic catalog. Tell us the brand and the market, and we suggest a starter mix, packaging and a practical quote. Small-batch first orders for new brands. Start small, and scale when it sells. Start with a small trial order.</p>
<p style="display:flex;flex-wrap:wrap;gap:16px;margin:0"><a href="/d2c-brand-launch/" style="color:#92600a">See how a small-batch first order works</a><a href="/inquiry/" style="color:#92600a">Tell us about your brand and market</a></p>
</div>`;
  }
  if (created) hero.insertAdjacentElement('afterend', block);
}

export function ensureQuickQuote(doc) {
  const path = doc.defaultView?.location?.pathname || '/';
  if (path !== '/' && path !== '') return;
  const root = doc.getElementById('root') || doc.body;
  // The first <section> in #root is the empty notifications region. A bare
  // "section" selector inserts the form before the hero. Wait for the hero.
  const hero = root.querySelector('section.relative, section[class*="min-h"]');
  if (!hero) return;
  if (doc.getElementById('jsy-quick-quote')) return;
  const block = doc.createElement('section');
  block.id = 'jsy-quick-quote';
    block.style.cssText = 'padding:28px 20px 36px;background:#f7f5f2';
    block.innerHTML = `<div style="max-width:720px;margin:0 auto;background:#fff;border:1px solid #e7e5e4;border-radius:16px;padding:22px 22px 18px">
<p class="jsx-eyebrow">Quick quote</p>
<h2 style="font-family:'Cormorant Garamond',serif;font-weight:500;font-size:1.8rem;margin:0 0 8px">Tell us about your brand and market</h2>
<p class="jsy-quote-note">We will suggest a starter collection, packaging and a practical quote. Include the market, stones, quantity and ship-to country.</p>
<form class="jsy-form" data-jsy-quick="1" action="https://formsubmit.co/84de44e7c16b22f5baa08c38d60c1461" method="POST">
<input type="hidden" name="_subject" value="Website inquiry – Home quick quote">
<input type="hidden" name="_template" value="table">
<input type="hidden" name="_captcha" value="false">
<input type="hidden" name="_next" value="https://jsycrystal.com/thank-you/">
<input type="hidden" name="source" value="home-quick-quote">
<input type="text" tabindex="-1" autocomplete="off" class="jsy-honeypot" aria-hidden="true" name="_honey">
<label>Your email<input type="email" name="email" required maxlength="320" autocomplete="email" placeholder="you@yourcompany.com"></label>
<label>What you need<textarea name="message" required maxlength="2000" rows="3" placeholder="Brand, market, stones, packaging, quantity"></textarea></label>
<label>Quantity (optional)<select name="quantity_band"><option value="">Select…</option><option value="trial">Small trial order</option><option value="small-batch">Small batch</option><option value="reorder">Reorder</option><option value="not-sure">Not sure yet</option></select></label>
<label>Website (optional)<input name="target_market_reference_sites" maxlength="300" placeholder="https://yourbrand.com"></label>
<p class="jsy-photo-note" data-jsy-upload-note="1">Send reference photos to marketing@jsycrystal.com.</p>
<button class="jsy-primary" type="submit">Send quick quote</button>
</form></div>`;
  const collection = doc.getElementById('complete-collection');
  const collectionFollowsHero = collection && (hero.compareDocumentPosition(collection) & 4);
  const anchor = collectionFollowsHero ? collection : hero;
  anchor.insertAdjacentElement('afterend', block);
}


export function ensureBuyerQuestions(doc) {
  const path = doc.defaultView?.location?.pathname || '/';
  if (path !== '/' && path !== '') return;
  if (doc.getElementById('jsy-buyer-questions')) return;
  const headings = [...doc.querySelectorAll('h2')];
  const mfg = headings.find(h => /^Our Manufacturing Services$/i.test((h.textContent || '').trim()));
  const anchor = mfg ? mfg.closest('section') : null;
  if (!anchor) return;
  const block = doc.createElement('section');
  block.id = 'jsy-buyer-questions';
  block.style.cssText = 'padding:72px 20px;background:#fafaf9;color:#1c1917';
  block.innerHTML = `<div style="max-width:1040px;margin:0 auto">
<p style="font-size:.72rem;letter-spacing:.22em;text-transform:uppercase;color:#92600a;margin:0 0 10px;text-align:center">Before you inquire</p>
<h2 style="font-family:'Cormorant Garamond',serif;font-weight:500;font-size:2.2rem;margin:0 0 12px;text-align:center">What buyers ask a natural stone jewelry manufacturer</h2>
<p style="margin:0 auto 28px;max-width:720px;line-height:1.6;text-align:center;color:#57534e">If you are looking for a reliable manufacturer specializing in natural stone jewelry and custom designs, these are the points buyers usually want explained before they send a design.</p>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:16px">
<article style="background:#fff;border:1px solid #e7e5e4;border-radius:16px;padding:22px">
<h3 style="font-family:'Cormorant Garamond',serif;font-size:1.35rem;margin:0 0 8px">Are you a natural stone jewelry manufacturer?</h3>
<p style="margin:0;line-height:1.55;color:#44403c">Yes. JSY is a custom natural stone jewelry manufacturer at our factory in Ketang, Shanwei. Bracelets are the main line. We also develop matching pieces when a collection needs them.</p>
</article>
<article style="background:#fff;border:1px solid #e7e5e4;border-radius:16px;padding:22px">
<h3 style="font-family:'Cormorant Garamond',serif;font-size:1.35rem;margin:0 0 8px">Can you make custom designs from my reference?</h3>
<p style="margin:0;line-height:1.55;color:#44403c">Yes. Send a photo, a sketch, or a piece you already sell. We develop the custom design with you and confirm a sample before production. We do not change the design or substitute a stone without discussing it with you.</p>
</article>
<article style="background:#fff;border:1px solid #e7e5e4;border-radius:16px;padding:22px">
<h3 style="font-family:'Cormorant Garamond',serif;font-size:1.35rem;margin:0 0 8px">Can I check the quality with a sample first?</h3>
<p style="margin:0;line-height:1.55;color:#44403c">Yes. Many new brands start with a sample of each design to judge the stones, finishing, clasp and comfort. The sample fee is quoted for your project. Small-batch trial orders are welcome.</p>
</article>
<article style="background:#fff;border:1px solid #e7e5e4;border-radius:16px;padding:22px">
<h3 style="font-family:'Cormorant Garamond',serif;font-size:1.35rem;margin:0 0 8px">Will my custom design stay confidential?</h3>
<p style="margin:0;line-height:1.55;color:#44403c">A customer design can be kept confidential and exclusive to that customer. We can sign an NDA. We do not publish a customer’s design.</p>
</article>
<article style="background:#fff;border:1px solid #e7e5e4;border-radius:16px;padding:22px">
<h3 style="font-family:'Cormorant Garamond',serif;font-size:1.35rem;margin:0 0 8px">Can you make a necklace and a matching bracelet?</h3>
<p style="margin:0;line-height:1.55;color:#44403c">Bracelets are what we make most. If your design includes a matching necklace, send the reference and we will tell you plainly what we can produce in natural stone.</p>
</article>
<article style="background:#fff;border:1px solid #e7e5e4;border-radius:16px;padding:22px">
<h3 style="font-family:'Cormorant Garamond',serif;font-size:1.35rem;margin:0 0 8px">Do I need separate suppliers for stones, logo tags and packaging?</h3>
<p style="margin:0;line-height:1.55;color:#44403c">No. One team at our factory in Ketang handles the natural stones, stringing, logo tags, cards and packaging, so you work with one contact.</p>
</article>
<article style="background:#fff;border:1px solid #e7e5e4;border-radius:16px;padding:22px">
<h3 style="font-family:'Cormorant Garamond',serif;font-size:1.35rem;margin:0 0 8px">Why is there no price list on the site?</h3>
<p style="margin:0;line-height:1.55;color:#44403c">A quote depends on the natural stone, the custom design and the packaging. Send your reference and we quote that project. We do not publish a generic price list.</p>
</article>
<article style="background:#fff;border:1px solid #e7e5e4;border-radius:16px;padding:22px">
<h3 style="font-family:'Cormorant Garamond',serif;font-size:1.35rem;margin:0 0 8px">How does a custom natural stone jewelry order start?</h3>
<p style="margin:0;line-height:1.55;color:#44403c">Send the design, the stones you have in mind, and the market you sell to. We learn the brand first, then suggest the mix and a practical quote.</p>
</article>
</div>
<p style="margin:28px 0 0;text-align:center"><a href="/inquiry/" style="display:inline-flex;align-items:center;background:#1c1917;color:#fff;text-decoration:none;padding:0 22px;height:44px;border-radius:6px;font-size:.9rem">Send your design for a quote</a></p>
</div>`;
  anchor.insertAdjacentElement('afterend', block);
}

export function startPublication(win, doc, loadLegacy) {
  injectHideStyle(doc);
  function normalizeLinks(root) {
    const links = [...(root.matches?.('a[href]') ? [root] : []),
      ...(root.querySelectorAll?.('a[href]') ?? [])];
    for (const anchor of links) {
      const href = anchor.getAttribute('href');
      const url = internalPageURL(href, win.location.href);
      if (!url || !href || href.startsWith('#')) continue;
      const canonical = `${url.pathname}${url.search}${url.hash}`;
      if (href !== canonical) anchor.setAttribute('href', canonical);
    }
  }
  normalizeLinks(doc);
  ensureFormFields(doc);
  stripWhatsApp(doc);
  let polishing = false;
  function nodeMatters(node) {
    if (!node || node.nodeType !== 1) return false;
    return (node.tagName || '').toUpperCase() !== 'FONT';
  }
  const observer = new win.MutationObserver(records => {
    if (polishing) return;
    let hrefChange = false;
    let structural = false;
    for (const record of records) {
      if (record.type === 'attributes') {
        if (record.attributeName === 'href') hrefChange = true;
      } else if (record.type === 'childList') {
        for (const node of record.addedNodes) {
          if (nodeMatters(node)) structural = true;
        }
      }
    }
    if (!hrefChange && !structural) return;
    polishing = true;
    try {
      if (hrefChange) {
        for (const record of records) {
          if (record.type !== 'attributes') continue;
          normalizeLinks(record.target);
          if (record.target.matches?.('a[href*="wa.me"]') && !(record.target.getAttribute('href') || '').includes('8613688980405')) record.target.remove();
        }
      }
      if (structural) {
        normalizeLinks(doc);
        ensureFormFields(doc);
        stripWhatsApp(doc);
        ensureEmailDock(doc);
        patchContactCopy(doc);
        upgradeInquiryForms(doc, win);
        ensureNeedCta(doc);
        ensureSubnav(doc);
        ensurePrimaryNav(doc);
        ensureFooterLinks(doc);
        ensureOfficialContact(doc);
        removeCartUI(doc);
        ensureWhoWeWork(doc);
        ensureD2CBrandCard(doc);
        if ((win.location.pathname || '/') === '/') {
          const hasBrand = !!doc.querySelector('.jsy-email-strip a[href="/d2c-brand-launch/"], .jsy-email-strip a[href="/d2c-brand-launch"]');
          const heroHas = !!doc.querySelector('section.relative a[href="/d2c-brand-launch/"], section.relative a[href="/d2c-brand-launch"]');
          if (!hasBrand || !heroHas) patchHomeHeroCopy(doc);
        }
        ensureBrandStart(doc);
        ensureQuickQuote(doc);
        ensureBuyerQuestions(doc);
        ensureCollectionFit(doc);
      }
    } finally {
      polishing = false;
    }
  });
  observer.observe(doc.documentElement, {
    childList: true, subtree: true, attributes: true, attributeFilter: ['href'],
  });

  doc.addEventListener('submit', event => {
    const form = event.target;
    if (!(form instanceof win.HTMLFormElement)) return;
    const action = form.getAttribute('action') || '';
    if (!action.includes('formsubmit.co/')) return;
    ensureFormFields(form);
    upgradeInquiryForms(doc, win);
  }, true);

  doc.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
        event.ctrlKey || event.shiftKey || event.altKey) return;
    const anchor = event.target?.closest?.('a[href]');
    if (!anchor || anchor.hasAttribute('download') ||
        (anchor.target && anchor.target !== '_self')) return;
    const href = anchor.getAttribute('href');
    if (!href || href.startsWith('#')) return;
    if (/wa\.me/i.test(href) && !href.includes('8613688980405')) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    const url = internalPageURL(href, win.location.href);
    if (!url) return;
    const current = new URL(win.location.href);
    if (url.pathname === current.pathname && url.search === current.search && url.hash) return;
    event.preventDefault();
    event.stopPropagation();
    win.location.assign(`${url.pathname}${url.search}${url.hash}`);
  }, true);

  const path = canonicalPath(win.location.pathname);
  const isStatic = STATIC_ROUTES.has(path) &&
    doc.documentElement.dataset.jsyRenderMode === 'static';
  // Static pages still get form/CTA polish (no React bundle).
  ensureSubnav(doc);
  ensureNeedCta(doc);
  upgradeInquiryForms(doc, win);
  ensurePrimaryNav(doc);
  ensureFooterLinks(doc);
      ensureOfficialContact(doc);
  removeCartUI(doc);
  ensureEmailDock(doc);
  if (isStatic) return;

  const afterLegacy = () => {
    const polish = () => {
      stripWhatsApp(doc);
      ensureFormFields(doc);
      ensureEmailDock(doc);
      patchContactCopy(doc);
      ensureSubnav(doc);
      ensureNeedCta(doc);
      upgradeInquiryForms(doc, win);
      ensurePrimaryNav(doc);
      ensureFooterLinks(doc);
      ensureOfficialContact(doc);
      removeCartUI(doc);
      if (path === '/') {
        ensureBuyerPathsCss(doc);
        patchHomeHeroCopy(doc);
        ensureBuyerPaths(doc);
        patchBuyerPathsCopy(doc);
        ensureBagCharmHomeLinks(doc);
        ensureTigerEyeHomeLink(doc);
        ensureWhoWeWork(doc);
        ensureD2CBrandCard(doc);
        ensureBrandStart(doc);
        ensureQuickQuote(doc);
        ensureBuyerQuestions(doc);
        ensureCollectionFit(doc);
      }
    };
    polish();
    win.setTimeout(polish, 50);
    win.setTimeout(polish, 300);
    win.setTimeout(polish, 1000);
    win.setTimeout(polish, 2500);
  };

  return Promise.resolve(loadLegacy()).then(afterLegacy).catch(afterLegacy);
}

if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  // Optional instrumentation must never block the existing site or forms.
  void import('./jsy-tracking.js').catch(() => {});
  startPublication(window, document, () => import('./home-image-20261118.js?v=20261211-lead'));
}
