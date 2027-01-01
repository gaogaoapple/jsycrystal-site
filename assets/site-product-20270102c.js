/** Static publication entry (2026-11-11b needs-based CTA; no catalog/price promises). Email-first contact (no WhatsApp).
 * STATIC_ROUTES are complete HTML pages: React is NOT loaded there.
 * Configure the public Web3Forms endpoint and native redirect. */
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
  '/crystal-car-charms/',
  '/wholesale-stackable-bracelet-sets/',
  '/beaded-phone-charms-straps/',
  '/mixed-metal-beaded-bracelets/',
  '/custom-beaded-chains-straps/',
  '/personalized-initial-letter-bracelets/',
  '/equestrian-keychains-bag-charms/',
  '/private-label-jewelry/',
  '/products/amethyst-crystal-bracelet/',
  '/products/rose-quartz-crystal-bracelet/',
  '/products/citrine-crystal-bracelet/',
  '/products/clear-quartz-crystal-bracelet/',
  '/products/four-seasons-phantom-quartz-crystal-bracelet/',
  '/products/gold-rutilated-quartz-crystal-bracelet/',
  '/products/golden-obsidian-crystal-bracelet/',
  '/products/silver-obsidian-crystal-bracelet/',
  '/how-it-works/',
  '/d2c-brand-launch/',
  '/blog/',
  '/blog/start-gemstone-bracelet-collection/',
  '/travel-group-gifts/',
  '/inquiry/',
  '/contact/',
  '/projects/',
  '/privacy/',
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
    if (!action.includes('api.web3forms.com/submit')) continue;
    ensureHidden(form, 'redirect', FORM_NEXT);
    ensureHidden(form, 'access_key', '50d11b05-d1b5-4d6b-8e18-732b22f5af7a');
  }
}


export const FORM_ALIAS = 'https://api.web3forms.com/submit';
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
  d2c: 'Website inquiry – D2C brand launch',
};

export function subjectFor(path, intent) {
  const key = (intent || '').toLowerCase().trim();
  if (key && INTENT_SUBJECTS[key]) return INTENT_SUBJECTS[key];
  if (/corporate-gifts|company-events/i.test(path)) return INTENT_SUBJECTS.corporate;
  if (/tour-groups|travel-group/i.test(path)) return INTENT_SUBJECTS.tour;
  if (/private-label/i.test(path)) return INTENT_SUBJECTS['private-label'];
  if (/d2c-brand-launch/i.test(path) || key === 'd2c') return INTENT_SUBJECTS.d2c;
  if (/oem-crystal|custom-gemstone/i.test(path)) return INTENT_SUBJECTS.custom;
  if (/wholesale|\/shop\/?/i.test(path)) return INTENT_SUBJECTS.wholesale;
  if (/equestrian-keychains-bag-charms/i.test(path)) return 'Website inquiry – Equestrian Collection';
  if (/inquiry|contact/i.test(path)) return 'Website inquiry';
  return 'Website inquiry';
}

function optionalFieldsHTML() {
  return `<div class="jsy-qualify" data-jsy-qualify="1">
<label>Buyer type (optional)<select name="buyer_type"><option value="">Select…</option><option value="shop/boutique">Retail shop or boutique</option><option value="brand/private label">Jewelry or lifestyle brand</option><option value="wholesaler/distributor">Wholesaler or distributor</option><option value="corporate/event gifts">Corporate or event gifts</option><option value="tour/travel group">Tour or travel group</option><option value="creative agency">Marketing or sourcing agency</option><option value="other">Other business</option></select></label><label>Total order quantity (optional)<select name="quantity_band"><option value="">Select…</option><option value="100–299 pieces">100–299 pieces</option><option value="300–499 pieces">300–499 pieces</option><option value="500–999 pieces">500–999 pieces</option><option value="1,000+ pieces">1,000+ pieces</option><option value="Sample first, then 100+ pieces">Sample first, then 100+ pieces</option><option value="Not sure yet">Not sure yet</option></select></label><label>Customization (optional)<select name="customization_level"><option value="">Select…</option><option value="Existing styles">Existing styles</option><option value="Logo tag or branded packaging">Logo tag or branded packaging</option><option value="Custom design or component">Custom design or component</option><option value="Not sure yet">Not sure yet</option></select></label><label>How did you find us? (optional)<select name="discovery_channel"><option value="">Select…</option><option value="ChatGPT">ChatGPT</option><option value="Other AI assistant">Other AI assistant</option><option value="Google search">Google search</option><option value="Social media">Social media</option><option value="Referral">Referral</option><option value="Other">Other</option></select></label>
<label>Needed by (optional)<input type="date" name="needed_by"/></label>
<label>Packaging needed (optional)<select name="packaging_needed">
<option value="">Select…</option>
<option value="yes">Yes</option>
<option value="no">No</option>
<option value="not sure">Not sure</option>
</select></label>
</div>`;
}

function ensureD2CInquiryFields(form, precheck) {
  const doc = form.ownerDocument;
  if (!form.querySelector('[name="d2c_brand"]')) {
    const label = doc.createElement('label');
    label.className = 'jsy-d2c-check';
    label.style.cssText = 'display:flex;align-items:flex-start;gap:8px;font-weight:600';
    label.innerHTML = '<input type="checkbox" name="d2c_brand" value="yes" style="margin-top:4px"> I am launching a new e-commerce / D2C brand';
    insertOptional(form, label);
  }
  if (!form.querySelector('[name="target_market_reference_sites"]')) {
    const label = doc.createElement('label');
    label.innerHTML = 'Website (optional)<input name="target_market_reference_sites" maxlength="300" placeholder="https://yourbrand.com">';
    insertOptional(form, label);
  }
  if (precheck) {
    const box = form.querySelector('[name="d2c_brand"]');
    if (box) box.checked = true;
  }
}

function hostIsGrid(el) {
  if (!el) return false;
  const inline = el.getAttribute?.('style') || '';
  if (/display\s*:\s*grid/i.test(inline)) return true;
  try {
    const view = el.ownerDocument?.defaultView;
    return !!(view && view.getComputedStyle(el).display === 'grid');
  } catch (e) {
    return false;
  }
}

function insertOptional(form, el) {
  const details = form.querySelector('details.jsy-optional-details');
  if (details) {
    details.appendChild(el);
    return;
  }
  const btn = form.querySelector('button[type="submit"], button.jsy-primary');
  if (btn) btn.insertAdjacentElement('beforebegin', el);
  else form.appendChild(el);
}

function keepOptionalInsideDetails(form) {
  const details = form.querySelector('details.jsy-optional-details');
  if (!details) return;
  const names = ['buyer_type', 'quantity_band', 'customization_level', 'discovery_channel', 'needed_by', 'packaging_needed', 'where_sell', 'd2c_brand', 'target_market_reference_sites'];
  for (const name of names) {
    const field = form.querySelector(`[name="${name}"]`);
    if (!field || details.contains(field)) continue;
    const block = field.closest('[data-jsy-qualify], label') || field;
    if (!details.contains(block)) details.appendChild(block);
  }
}

function placeInsideForm(form, el) {
  const label = form.querySelector('label');
  if (label) form.insertBefore(el, label);
  else form.appendChild(el);
}

function tuckGridSupport(form) {
  const host = form.parentElement;
  if (!host || !hostIsGrid(host)) return;
  const label = form.querySelector('label');
  for (const el of [...host.children]) {
    if (el === form) continue;
    if (!el.matches?.('.jsy-need-near, .jsy-quote-note, .jsy-photo-note')) continue;
    if (label) form.insertBefore(el, label);
    else form.appendChild(el);
  }
}

function gridHasCopyColumn(form) {
  const host = form.parentElement;
  if (!host || !hostIsGrid(host)) return false;
  return [...host.children].some(el => {
    if (el === form) return false;
    if (el.matches?.('.jsy-need-near, .jsy-quote-note, .jsy-photo-note')) return false;
    return !!((el.textContent || '').trim());
  });
}

function settleUploadNotice(form, path) {
  const scope = form.closest('section') || form.parentElement || form;
  const photos = [...scope.querySelectorAll('.jsy-photo-note')];
  const marked = scope.querySelector('[data-jsy-upload-note]');
  const onD2C = /\/d2c-brand-launch\/?/.test(path || '');
  if (onD2C || marked) {
    photos.forEach(el => { if (!el.hasAttribute('data-jsy-upload-note')) el.remove(); });
    return;
  }
  photos.slice(1).forEach(el => el.remove());
  if (scope.querySelector('.jsy-photo-note')) return;
  const note = form.ownerDocument.createElement('p');
  note.className = 'jsy-photo-note';
  note.setAttribute('data-jsy-upload-note', '1');
  note.textContent = 'Send reference photos to marketing@jsycrystal.com.';
  placeInsideForm(form, note);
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
  const forms = [...(doc.querySelectorAll?.('form[action*="api.web3forms.com"]') ?? [])];
  for (const form of forms) {
    ensureHidden(form, 'redirect', FORM_NEXT);
    ensureHidden(form, 'access_key', '50d11b05-d1b5-4d6b-8e18-732b22f5af7a');
    ensureHidden(form, 'subject', subject);
    ensureHidden(form, 'from_name', 'JSY Website');
    if (!form.querySelector('input[name="botcheck"]')) {
      const honey = form.ownerDocument.createElement('input');
      honey.type = 'checkbox';
      honey.hidden = true;
      honey.name = 'botcheck';
      honey.tabIndex = -1;
      honey.autocomplete = 'off';
      honey.className = 'jsy-honeypot';
      honey.setAttribute('aria-hidden', 'true');
      form.appendChild(honey);
    }
    // Optional qualification fields
    if (!form.dataset.jsyQuick && !form.querySelector('[data-jsy-qualify], select[name="buyer_type"]')) {
      const wrap = form.ownerDocument.createElement('div');
      wrap.innerHTML = optionalFieldsHTML();
      const block = wrap.firstElementChild;
      insertOptional(form, block);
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
        d2c: 'brand/private label',
      };
      if (map[intent]) buyer.value = map[intent];
    }
    if (/\/inquiry\/?/.test(path) || /\/d2c-brand-launch\/?/.test(path) || intent === 'd2c') {
      ensureD2CInquiryFields(form, /\/d2c-brand-launch\/?/.test(path) || intent === 'd2c');
    }
    if (!form.querySelector('select[name="where_sell"]')) {
      const sell = form.ownerDocument.createElement('label');
      sell.innerHTML = 'Where do you sell? (optional)<select name="where_sell"><option value="">Select…</option><option value="store">Store</option><option value="online">Online</option><option value="both">Both</option></select>';
      insertOptional(form, sell);
    }
    const scope = form.closest('section') || form.parentElement;
    const skipGridNotes = gridHasCopyColumn(form);
    if (!form.dataset.jsyQuick && !skipGridNotes && !(scope && scope.querySelector('.jsy-quote-note'))) {
      const note = form.ownerDocument.createElement('p');
      note.className = 'jsy-quote-note';
      note.textContent = 'To quote quickly, tell us: your shop type and website, the style or stones, quantity, and the ship-to country and date you need it.';
      if (hostIsGrid(form.parentElement)) placeInsideForm(form, note);
      else form.insertAdjacentElement('beforebegin', note);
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
    if (!form.dataset.jsyQuick && !skipGridNotes && !/\/(?:inquiry|contact)\/?/.test(path) && !(scope && scope.querySelector('.jsy-need-near, .jsy-catalog-near'))) {
      const p = form.ownerDocument.createElement('p');
      p.className = 'jsy-need-near';
      p.textContent = /\/custom-gemstone-bracelet\/?/.test(path)
        ? 'Start with your shop type, the style you want, and your estimated quantity. Add stones, tags or packaging if you already know them.'
        : 'Tell us your quantity, stones, packaging and timeline. We reply within 24 business hours with suggestions and next steps.';
      if (hostIsGrid(form.parentElement)) placeInsideForm(form, p);
      else form.insertAdjacentElement('beforebegin', p);
    }
    for (const extra of [...form.querySelectorAll('input[name="quantity"]')]) extra.closest('label')?.remove();
    if (!form.dataset.jsyQuick) settleUploadNotice(form, path);
    keepOptionalInsideDetails(form);
    tuckGridSupport(form);
    const product = productNameFor(doc, path);
    if (product) rememberProduct(form, product, false);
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

function productNameFor(doc, path) {
  const asks = [...doc.querySelectorAll('a[href*="#inquiry-form"]')].map(a => {
    const text = (a.textContent || '').replace(/\s+/g, ' ').trim();
    const match = text.match(/^Ask about\s+(.+?)(?:\s*→)?$/i);
    return match ? match[1].trim() : '';
  }).filter(Boolean);
  if (asks.length === 1) return asks[0];
  if (asks.length > 1) return '';
  if (!/\/products\//.test(path || '')) return '';
  const h1 = (doc.querySelector('h1')?.textContent || '').replace(/\s+/g, ' ').trim();
  return h1 && h1.length < 80 ? h1 : '';
}

function rememberProduct(form, product, force) {
  if (!product) return;
  let input = form.querySelector('input[name="product"]');
  if (!input) {
    input = form.ownerDocument.createElement('input');
    input.type = 'hidden';
    input.name = 'product';
    form.appendChild(input);
  }
  if (force || !input.value) input.value = product;
  const message = form.querySelector('[name="message"]');
  if (message && (force || !message.value.trim())) message.value = `Asking about ${product}. `;
  const subject = form.querySelector('input[name="subject"]');
  if (subject && (force || subject.value === 'Website inquiry')) subject.value = `Website inquiry – ${product}`;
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
      a.textContent = text.toLowerCase().includes('see the full') ? 'See wholesale bracelets →' : 'Explore wholesale';
    } else if (/^(Full )?Catalog$/i.test(text) && /\/shop\/?/i.test(href)) {
      a.textContent = 'Wholesale';
    } else if (/wholesale catalog/i.test(text)) {
      a.textContent = text.replace(/wholesale catalog/ig, 'wholesale bracelets');
    } else if (/^Browse the catalog$/i.test(text)) {
      a.textContent = 'Compare bracelet stones';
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
    <p class="jsy-buyer-paths-lead">Natural stone beaded bracelets — custom programs for end clients, and wholesale supply for distributors.</p>
    <div class="jsy-buyer-paths-grid">
      <article class="jsy-buyer-card">
        <img src="/media/travel-group-gifts-concept.webp" alt="Natural stone bracelets prepared as travel and tour group gifts" width="640" height="400" loading="lazy" decoding="async">
        <h3>Custom for end clients</h3>
        <p>Tour groups, company annual meetings, and boutique exclusive designs — made to your brief.</p>
        <ul>
          <li><a href="/travel-group-gifts/">Travel &amp; tour group gifts</a></li>
          <li><a href="/corporate-gifts/">Corporate &amp; annual meeting gifts</a></li>
          <li><a href="/custom-gemstone-bracelet/">Boutique &amp; crystal-shop custom</a></li>
        </ul>
        <div class="jsy-buyer-card-actions">
          <a class="jsx-btn" href="/custom-gemstone-bracelet/">Explore custom</a>
          <a class="jsy-buyer-quote" href="/inquiry/#inquiry-form">Get a quote</a>
        </div>
      </article>
      <article class="jsy-buyer-card">
        <img src="/media/brand-collection-faceted-20261020.webp" alt="Wholesale natural stone beaded bracelets for distributors and private label" width="640" height="400" loading="lazy" decoding="async">
        <h3>Wholesale for distributors</h3>
        <p>Bulk natural-stone bracelets for wholesalers who resell to retailers, with private label packaging and tags.</p>
        <ul>
          <li><a href="/shop/">Wholesale bracelets</a></li>
          <li><a href="/private-label-jewelry/">Private label &amp; packaging</a></li>
        </ul>
        <div class="jsy-buyer-card-actions">
          <a class="jsx-btn" href="/shop/">Explore wholesale</a>
          <a class="jsy-buyer-quote" href="/inquiry/#inquiry-form">Get a quote</a>
        </div>
      </article>
    </div>
  </div>
</section>`;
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

export function patchHomeHeroCopy(doc) {
  const h1 = doc.querySelector('#root h1');
  if (h1 && /Jewelry Manufacturer|Gemstone/i.test(h1.textContent || '')) {
    h1.innerHTML = 'Custom Natural Stone Bracelets<br><em class="italic" style="color: var(--gold);">for Tour Groups, Corporate Events &amp; Boutiques</em>';
  }
  const lead = doc.querySelector('#root section.relative p.text-white\\/80, #root section.relative p[class*="text-white"]');
  // fragile; also try first muted paragraph under hero
  const hero = doc.querySelector('#root section.relative, #root section[class*="min-h"]');
  if (hero) {
    const ps = [...hero.querySelectorAll('p')];
    if (ps[0] && /private label|jewelry brands/i.test(ps[0].textContent || '')) {
      ps[0].textContent = 'Custom programs for travel groups, company gifts and boutique exclusives — plus wholesale supply and private label for distributors. Natural stone beaded bracelets from our factory in Ketang, Shanwei.';
    }
    if (ps[1] && /Serving|worldwide|brands/i.test(ps[1].textContent || '')) {
      ps[1].textContent = 'Two paths: custom for end clients, and wholesale for distributors';
    }
  }
}


function onPageInquiryHash(doc) {
  if (doc.getElementById('inquiry-form')) return '#inquiry-form';
  if (doc.getElementById('jsy-quick-quote')) return '#jsy-quick-quote';
  const form = doc.querySelector('form.jsy-form, form[action*="api.web3forms.com"]');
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
    lead.textContent = 'Your email and a short note are enough. We reply within 24 business hours.';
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


export function bindInquiryScrollOffset(win, doc) {
  const form = doc.getElementById('inquiry-form');
  if (!form) return;
  const stickyBottom = () => {
    let bottom = 0;
    for (const el of doc.querySelectorAll('header, #jsy-subnav, .jsx-hd')) {
      const pos = win.getComputedStyle(el).position;
      if (pos !== 'sticky' && pos !== 'fixed') continue;
      const box = el.getBoundingClientRect();
      if (box.height > 0 && box.top < 4 && box.bottom > bottom) bottom = box.bottom;
    }
    return Math.ceil(bottom);
  };
  const apply = () => {
    const gap = stickyBottom() + 16;
    form.style.scrollMarginTop = gap + 'px';
  };
  const reveal = () => {
    apply();
    if ((win.location.hash || '') !== '#inquiry-form') return;
    const email = form.querySelector('input[name="email"]') || form;
    const box = email.getBoundingClientRect();
    const limit = stickyBottom() + 16;
    const formTop = form.getBoundingClientRect().top;
    const looking = box.bottom > stickyBottom() && box.top < win.innerHeight;
    if (looking && (box.top < limit - 1 || Math.abs(formTop - limit) > 8)) {
      form.scrollIntoView({ block: 'start', behavior: 'auto' });
    }
  };
  apply();
  win.addEventListener('resize', reveal);
  win.addEventListener('hashchange', reveal);
  win.addEventListener('load', reveal);
  if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(reveal);
  for (const img of doc.querySelectorAll('img')) {
    if (!img.complete) img.addEventListener('load', reveal, { once: true });
  }
  win.setTimeout(reveal, 0);
  win.setTimeout(reveal, 350);
  win.setTimeout(reveal, 1200);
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
    const tag = (node.tagName || '').toUpperCase();
    if (tag === 'FONT') return false;
    return true;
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
    if (!action.includes('api.web3forms.com/submit')) return;
    ensureFormFields(form);
    upgradeInquiryForms(doc, win);
  }, true);

  doc.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
        event.ctrlKey || event.shiftKey || event.altKey) return;
    const anchor = event.target?.closest?.('a[href]');
    if (!anchor || anchor.hasAttribute('download') ||
        (anchor.target && anchor.target !== '_self')) return;
    const ask = (anchor.textContent || '').replace(/\s+/g, ' ').trim().match(/^Ask about\s+(.+?)(?:\s*→)?$/i);
    if (ask) {
      const form = doc.getElementById('inquiry-form') || doc.querySelector('form[action*="api.web3forms.com"]');
      if (form) rememberProduct(form, ask[1].trim(), true);
    }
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
  bindInquiryScrollOffset(win, doc);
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
      bindInquiryScrollOffset(win, doc);
      if (path === '/') {
        ensureBuyerPathsCss(doc);
        patchHomeHeroCopy(doc);
        ensureBuyerPaths(doc);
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
  void import('./jsy-tracking-20270102b.js').catch(() => {});
  startPublication(window, document, () => import('./legacy-20270102b.js'));
}
