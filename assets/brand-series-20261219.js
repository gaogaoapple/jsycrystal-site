// The home renderer replaces its root. Preserve the original, crawlable section.
const homeStudy = document.getElementById('bc-home');
if (homeStudy) {
  const mount = () => {
    const collection = document.getElementById('complete-collection');
    if (collection && !homeStudy.isConnected) collection.after(homeStudy);
  };
  const observer = new MutationObserver(mount);
  observer.observe(document.getElementById('root'), {subtree:true,childList:true});
  mount();
}
// A short, editable subject identifies the contact link only. No visitor data.
const subject = document.querySelector('meta[name="jsy-mail-subject"]')?.content;
if (subject) {
  const email = 'mailto:marketing@jsycrystal.com';
  const mark = a => {
    if (a?.getAttribute('href') === email) a.href = email + '?subject=' + encodeURIComponent(subject);
  };
  document.querySelectorAll('a[href^="mailto:"]').forEach(mark);
  for (const event of ['focusin','pointerdown','click','contextmenu']) {
    document.addEventListener(event, e => mark(e.target.closest?.('a[href^="mailto:"]')), true);
  }
}
const brief = document.querySelector('form .bc-brief');
if (brief) {
  const route = brief.querySelector('[name=project_route]');
  const use = brief.querySelector('[name=project_use]');
  const hint = brief.querySelector('.bc-hint');
  const msg = brief.closest('form').querySelector('[name=message]');
  const original = msg.placeholder;
  const q = new URLSearchParams(location.search);
  const routes = {'brand-collection':'brand','design-quote':'design'};
  const examples = {
    gift:['Share the estimated quantity, budget per gift or total budget, and in-hand date.','We need a charm for our skincare launch. Each gift will go with a full-size product.'],
    retail:['If known, include the retail price, buying range and quantity per design.','We want three bag charms to match our best-selling scents.'],
    set:['Include the space inside the box, number of sets and delivery date if known.','Our gift set has space for a small accessory next to the bottle.']
  };
  if (!route.value && Object.hasOwn(routes,q.get('intent'))) route.value = routes[q.get('intent')];
  if (!use.value && Object.hasOwn(examples,q.get('use'))) use.value = q.get('use');
  const update = () => {
    const brand = route.value === 'brand';
    const design = route.value === 'design';
    const prompt = brand ? 'A product link or a short description of your audience is enough to start.' :
      design ? 'Share a reference link and the details you want to keep.' : '';
    const choice = examples[use.value];
    hint.textContent = [prompt,choice?.[0]].filter(Boolean).join(' ');
    hint.hidden = !hint.textContent;
    msg.placeholder = choice?.[1] || (brand ? 'Tell us about your product range and who the accessory is for.' : original);
  };
  route.addEventListener('change',update);
  use.addEventListener('change',update);
  document.querySelectorAll('[data-bc-route]').forEach(link => link.addEventListener('click',()=>{
    route.value = link.dataset.bcRoute;
    update();
  }));
  update();
}
const print = document.querySelector('.bc-print');
if (print) {
  print.hidden = false;
  print.addEventListener('click',()=>window.print());
}
