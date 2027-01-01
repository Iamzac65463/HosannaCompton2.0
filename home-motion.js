/* Homepage only — scroll-triggered entrances and scroll-linked depth.
   No third-party runtime or changes to existing forms, dialogs or carousels. */
(() => {
  'use strict';
  const root = document.documentElement;
  const header = document.querySelector('body > header');
  const main = document.querySelector('main#main');
  const hero = main?.querySelector('.mission-hero');
  if (!main || !hero || !header || !('IntersectionObserver' in window)) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = matchMedia('(max-width: 800px)');
  const groups = new Map();
  const drift = new Map();
  const backgrounds = new Set();
  const nodes = [];
  let cue, observer, backgroundObserver, raf = 0;
  const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
  const all = (selector) => Array.from(document.querySelectorAll(selector));
  const groupOf = el => el.closest('main > section, .journey-visit, .journey-footer, #faith-marquee');
  function reveal(selector, duration = 1100, delay = 0, rise = 45, side = 0, stagger = 0) {
    all(selector).forEach((el, i) => {
      if (el.hasAttribute('data-hm-reveal')) return;
      const group = groupOf(el);
      if (!group) return;
      el.setAttribute('data-hm-reveal', '');
      el.style.setProperty('--hm-duration', duration + 'ms');
      el.style.setProperty('--hm-delay', Math.min(delay + i * stagger, 850) + 'ms');
      el.style.setProperty('--hm-rise', rise + 'px');
      el.style.setProperty('--hm-side', side + 'px');
      // Content already above a restored/deep-linked scroll position remains readable.
      el.dataset.hmState = el.getBoundingClientRect().bottom < 0 ? 'shown' : 'waiting';
      if (!groups.has(group)) groups.set(group, []);
      groups.get(group).push(el);
      nodes.push(el);
    });
  }
  function depth(selector, amplitude) {
    all(selector).forEach(el => {
      const group = groupOf(el);
      if (!group) return;
      el.setAttribute('data-hm-drift', '');
      drift.set(el, { group, amplitude });
    });
  }
  function show(el) { el.dataset.hmState = 'shown'; }

  try {
    // Hero: the original three lines enter one at a time, then supporting copy.
    reveal('.hero-statement h1 > span, .hero-statement h1 > em', 1000, 40, 44, 0, 155);
    reveal('.hero-purpose', 1250, 440, 24);
    reveal('.hero-actions', 650, 650, 22);
    depth('.mission-hero .hero-inner', 78);

    // Event artwork: preserve its full framing and original viewer.
    reveal('#upcoming-events h2', 1050, 0, 42);
    reveal('#upcoming-events .flyer-calendar', 700, 140, 20);
    reveal('#upcoming-events .flyer-grid > article', 1350, 100, 48, 0, 130);
    depth('#upcoming-events h2', 24);

    // Preserve the marquee's existing independent pause and loop.
    reveal('#faith-marquee', 700, 0, 0);
    // Standalone Where You Belong invitation.
    reveal('#about .eyebrow', 750, 0, 20);
    reveal('#about h2 > span, #about h2 > em', 1250, 60, 48, 0, 160);
    reveal('#about .button', 700, 230, 25);
    depth('#about h2', 40);

    // Existing horizontal rail: only visible cards enter; their 3D flip and
    // scroll-snap remain independent.
    reveal('#celebrate > .eyebrow', 750, 0, 22);
    reveal('#celebrate > h2', 1250, 50, 50);
    reveal('#celebrate .controls', 650, 100, 18);
    reveal('#celebrate .gathering-card', 1000, 0, 14, 0, 105);
    depth('#celebrate > h2', 34);

    // Community photographs retain their exact masks, crops and placement.
    reveal('#community .eyebrow', 800, 0, 20);
    reveal('#community h2', 1400, 60, 48);
    reveal('#community .heart-copy > p:not(.eyebrow)', 1700, 100, 26);
    reveal('#community .fellowship-mosaic', 1300, 80, 30);
    reveal('#community .heart-panel', 1450, 110, 34, 0, 150);
    depth('#community h2', 36);
    depth('#community .fellowship-mosaic', -20);
    depth('#community .heart-panel.monochrome', 14);
    depth('#community .heart-panel.color', -15);

    // Pastoral portrait and biography: independent entrances and readable
    // stagger, with no crop/scale or text replacement.
    reveal('.pastoral > img', 1500, 40, 48);
    reveal('.pastoral .eyebrow', 750, 0, 22);
    reveal('.pastoral h2', 1300, 45, 46);
    reveal('.pastoral-bio h3', 1050, 55, 30);
    reveal('.pastoral-bio p', 1150, 0, 21, 0, 100);
    depth('.pastoral > img', -26);
    depth('.pastoral h2', 30);

    // Text sign-up and visit actions keep their original URLs and content.
    reveal('#stay-connected .text-chat-icon', 1000, 0, 32);
    reveal('#stay-connected h2', 1250, 80, 48);
    reveal('#stay-connected .text-subhead, #stay-connected .text-copy', 1100, 100, 27, 0, 90);
    reveal('#stay-connected .text-signup', 700, 200, 24);
    depth('#stay-connected h2', 30);

    reveal('#visit .eyebrow', 750, 0, 20);
    reveal('#visit h2', 1250, 55, 44);
    reveal('#visit .journey-visit-details > p', 1050, 0, 22, 0, 100);
    reveal('#visit .visit-links', 700, 175, 22);
    reveal('.journey-footer .journey-wordmark', 1300, 0, 44);
    reveal('.journey-footer .journey-bottom', 850, 0, 15);
    depth('#visit h2', 28);

    // Reveal when content enters the viewport, including horizontally
    // scrolling cards. No scroll hijacking or layout changes.
    observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) show(entry.target);
      }
    }, { rootMargin: '0px 0px -5% 0px', threshold: 0 });
    nodes.forEach(el => observer.observe(el));

    // Smooth transition into the existing background colors of key chapters.
    let previous = '#17251d';
    for (const el of all('main > section, .journey-footer')) {
      if (el === hero || el.hidden) continue;
      const own = getComputedStyle(el).backgroundColor;
      if (own === 'rgba(0, 0, 0, 0)' || own === 'transparent') continue;
      el.style.setProperty('--hm-own-bg', own);
      el.style.setProperty('--hm-prev-bg', previous);
      el.dataset.hmBg = 'ready';
      backgrounds.add(el);
      previous = own;
    }
    backgroundObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) entry.target.dataset.hmBg = 'entered';
      }
    }, {rootMargin:'0px 0px -18% 0px', threshold:0});
    backgrounds.forEach(el => backgroundObserver.observe(el));

    // Add a small, accessible scroll cue in the existing bottom hero padding.
    const next = [...main.querySelectorAll(':scope > section')].find(el => el !== hero && !el.hidden && el.id);
    if (next) {
      cue = document.createElement('a');
      cue.className = 'hero-scroll-cue';
      cue.href = '#' + next.id;
      cue.setAttribute('aria-label', 'Scroll to the next section');
      cue.textContent = '↓';
      hero.append(cue);
    }

    function frame() {
      raf = 0;
      const height = window.innerHeight;
      const y = window.scrollY || 0;
      const compact = y > 80;
      header.classList.toggle('hm-compact', compact);
      if (cue) {
        const away = y > 150;
        cue.classList.toggle('hm-cue-away', away);
        cue.tabIndex = away ? -1 : 0;
      }
      if (reduced.matches) return;
      // Read section geometry once per frame, then update all visual targets.
      const rects = new Map();
      const rect = group => {
        if (!rects.has(group)) rects.set(group, group.getBoundingClientRect());
        return rects.get(group);
      };
      const changes = [];
      for (const [group, children] of groups) {
        const box = rect(group);
        if (box.height && box.top > height + 55) {
          // Reset only when a section is safely below the screen, avoiding
          // flicker around the reveal threshold. Revisiting it replays motion.
          children.forEach(el => {
            if (el.dataset.hmState === 'shown' && !el.contains(document.activeElement)) {
              changes.push(() => { el.dataset.hmState = 'waiting'; });
            }
          });
        }
      }
      for (const section of backgrounds) {
        if (rect(section).top > height + 55 && section.dataset.hmBg === 'entered')
          changes.push(() => { section.dataset.hmBg = 'ready'; });
      }
      for (const [el, info] of drift) {
        const box = rect(info.group);
        if (!box.height) continue;
        const amount = info.group === hero
          ? -clamp(y / Math.max(1, box.height * .7), 0, 1) * info.amplitude
          : clamp((box.top + box.height / 2 - height / 2) / ((height + box.height) / 2), -1, 1) * info.amplitude;
        const offset = amount * (mobile.matches ? .65 : 1);
        changes.push(() => el.style.setProperty('--hm-drift', offset.toFixed(2) + 'px'));
      }
      changes.forEach(apply => apply());
    }
    const schedule = () => { if (!raf) raf = requestAnimationFrame(frame); };
    root.classList.add('hm-active');
    window.addEventListener('scroll', schedule, {passive:true});
    window.addEventListener('resize', schedule, {passive:true});
    reduced.addEventListener?.('change', schedule);
    document.addEventListener('focusin', e => {
      let el = e.target;
      while (el && el !== document.body) {
        if (el.hasAttribute?.('data-hm-reveal')) show(el);
        el = el.parentElement;
      }
    });
    frame();

    // The site's existing welcome promotion covers the hero on first visit.
    // Play the entrance once it closes, rather than behind the promotion.
    let watchedPromo = false;
    function watchWelcomePromotion() {
      const promo = document.getElementById('hosanna-promo');
      if (watchedPromo || !promo || getComputedStyle(promo).display === 'none') return;
      watchedPromo = true;
      const listener = new MutationObserver(() => {
        if (promo.isConnected && getComputedStyle(promo).display !== 'none' && !promo.hidden) return;
        listener.disconnect();
        if (reduced.matches || window.scrollY > 80) return;
        const items = groups.get(hero) || [];
        items.forEach(el => { el.dataset.hmState = 'waiting'; });
        if (cue) cue.style.animation = 'none';
        requestAnimationFrame(() => requestAnimationFrame(() => {
          items.forEach(show);
          if (cue) cue.style.removeProperty('animation');
        }));
      });
      listener.observe(promo, { attributes:true, attributeFilter:['style','class','hidden','aria-hidden'] });
      if (promo.parentNode) listener.observe(promo.parentNode,{childList:true});
    }
    document.addEventListener('DOMContentLoaded',watchWelcomePromotion,{once:true});
    window.addEventListener('load',watchWelcomePromotion,{once:true});
    watchWelcomePromotion();
  } catch (error) {
    // The page, links and photos remain visible if motion cannot initialize.
    observer?.disconnect();
    backgroundObserver?.disconnect();
    root.classList.remove('hm-active');
    header.classList.remove('hm-compact');
    cue?.remove();
    console.warn('Homepage motion unavailable:', error);
  }
})();
