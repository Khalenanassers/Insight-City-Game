// Browser evaluation. Paste into the browser tool's javascript_exec on any screen, at 1440, 1024, 768 and 390 wide.
// It returns a JSON report. Every list should be empty. See docs/quality-gates.md.
(() => {
  const vis = el => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none'; };
  const name = el => (el.getAttribute('aria-label') || el.getAttribute('aria-labelledby') || el.textContent || el.getAttribute('title') || '').trim();
  const controls = [...document.querySelectorAll('button, a[href], input, select, textarea, [role=button], [tabindex]:not([tabindex="-1"])')].filter(vis);
  const desc = el => `${el.tagName.toLowerCase()}${el.className && typeof el.className === 'string' ? '.' + el.className.split(' ')[0] : ''} "${name(el).slice(0, 30)}"`;
  const small = controls.filter(el => { const r = el.getBoundingClientRect(); return r.width < 44 || r.height < 44; }).map(desc);
  const unnamed = controls.filter(el => el.tagName !== 'INPUT' ? !name(el) : !(el.getAttribute('aria-label') || el.id && document.querySelector(`label[for="${el.id}"]`) || el.placeholder)).map(desc);
  const noAlt = [...document.querySelectorAll('img')].filter(i => !i.hasAttribute('alt')).map(i => i.src.slice(-30));
  const overflow = document.documentElement.scrollWidth > innerWidth + 1;
  const h = [...document.querySelectorAll('h1,h2,h3,h4')].map(e => +e.tagName[1]);
  const headingSkips = h.filter((n, i) => i > 0 && n - h[i - 1] > 1).length;
  const h1 = document.querySelectorAll('h1').length;
  const tinyText = [...document.querySelectorAll('p, span, button, label, li')].filter(vis).filter(e => e.childNodes.length && [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) && parseFloat(getComputedStyle(e).fontSize) < 12).map(desc);
  return {
    width: innerWidth,
    horizontalOverflow: overflow,
    tapTargetsUnder44: small,        // phones: fix these
    controlsWithoutName: unnamed,    // must be empty
    imagesWithoutAlt: noAlt,         // must be empty
    headingSkips, h1Count: h1,       // skips 0, h1 exactly 1
    textUnder12px: tinyText,         // must be empty
    reducedMotionQuery: matchMedia('(prefers-reduced-motion: reduce)').matches,
  };
})()
