// Optional engagement signals. Existing lead counting stays in jsy-tracking-20270102.js.
// With no GA4 destination, do not request any analytics resources.
import { GA4_MEASUREMENT_ID as ga } from './jsy-tracking-config.js';

const page = window.location.pathname;
const target = page === '/' ? '#jsy-quick-quote' : '#inquiry-form';
// Close the native disclosure menu so it does not cover the form on mobile.
document.addEventListener('click', e => {
  const link = e.target.closest?.('details.jsx-mnav a[href="#inquiry-form"]');
  if (link) link.closest('details').open = false;
}, true);
const isBrief = el => el?.matches?.('form[action^="https://api.web3forms.com/submit"]');
if (document.querySelector(target) && /^G-(?!X+$)[A-Z0-9]{6,16}$/.test(ga)) {
  const sent = new Set();
  function report(eventName) {
    if (sent.has(eventName) || typeof window.gtag !== 'function') return;
    sent.add(eventName);
    window.gtag('event', eventName, {
      send_to: ga, page_path: page, page_location: window.location.origin + page,
      page_referrer: '', brief_version: '20261218b'
    });
  }
  // Fixed event names only. Never read, record or transmit field values.
  document.addEventListener('click', e => {
    if (e.target.closest?.('a[href="' + target + '"]')) report('quote_cta_click');
  }, true);
  document.addEventListener('input', e => {
    if (e.isTrusted && isBrief(e.target.form) && e.target.matches('textarea,input[type="email"]'))
      report('quote_form_started');
  }, true);
  if (typeof IntersectionObserver === 'function') {
    const observer = new IntersectionObserver(items => {
      for (const item of items) {
        if (item.isIntersecting && item.target.isConnected) report('quote_form_view');
      }
    }, {threshold: 0.5});
    const field = document.querySelector(target + ' input[type="email"]');
    if (field) observer.observe(field);
  }
  function depth() {
    const height = document.documentElement.scrollHeight;
    if (window.scrollY > 0 && height > window.innerHeight &&
        window.scrollY + window.innerHeight >= 0.5 * height) {
      report('quote_page_halfway');
      if (sent.has('quote_page_halfway')) window.removeEventListener('scroll', depth);
    }
  }
  window.addEventListener('scroll', depth, {passive: true});
}
