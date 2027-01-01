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
  const groupOf = el => el.closest('main > section, .journey-footer, #faith-marquee');
  function reveal(selector, duration = 1100, delay = 0, rise = 45, side = 0, stagger = 0, kind = 'rise') {
    all(selector).forEach((el, i) => {
      if (el.hasAttribute('data-hm-reveal')) return;
      const group = groupOf(el);
      if (!group) return;
      el.setAttribute('data-hm-reveal', '');
      el.dataset.hmKind = kind;
      el.style.setProperty('--hm-duration', duration + 'ms');
      el.style.setProperty('--hm-delay', Math.min(delay + i * stagger, kind === 'card' ? 300 : 650) + 'ms');
      el.style.setProperty('--hm-rise', rise + 'px');
      el.style.setProperty('--hm-side', side + 'px');
      // Content already above a restored/deep-linked scroll position remains readable.
      el.dataset.hmState = el.getBoundingClientRect().bottom < 0 ? 'shown' : 'waiting';
      if (!groups.has(group)) groups.set(group, []);
      groups.get(group).push(el);
      nodes.push(el);
    });
  }
  function depth(selector, amplitude, side = 0, zoom = 0) {
    all(selector).forEach(el => {
      const group = groupOf(el);
      if (!group) return;
      el.setAttribute('data-hm-drift', '');
      drift.set(el, { group, amplitude, side, zoom });
    });
  }
  function show(el) { el.dataset.hmState = 'shown'; }

  // Animate the original words, without changing the heading text or wrapping
  // its complete phrases in fixed-width containers.
  function kineticWords(selector) {
    all(selector).forEach(heading => {
      const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
      const originals = [];
      while (walker.nextNode()) originals.push(walker.currentNode);
      let index = 0;
      originals.forEach(node => {
        const parts = node.data.match(/\s+|\S+/g);
        if (!parts || !parts.some(part => /\S/.test(part))) return;
        const fragment = document.createDocumentFragment();
        parts.forEach(part => {
          if (!/\S/.test(part)) { fragment.append(document.createTextNode(part)); return; }
          const word = document.createElement('span');
          word.className = 'hm-kinetic-word';
          word.textContent = part;
          word.style.setProperty('--hm-word-delay', Math.min(index * 82, 420) + 'ms');
          word.style.setProperty('--hm-word-tilt', (index % 2 ? 5 : -5) + 'deg');
          fragment.append(word);
          index++;
        });
        node.replaceWith(fragment);
      });
    });
  }

  try {
    // The mission unfolds as three separately directed typographic lines.
    reveal('.hero-statement h1 > span, .hero-statement h1 > em', 1000, 0, 72, 0, 145, 'line');
    reveal('.hero-purpose', 950, 320, 42);
    reveal('.hero-actions', 720, 480, 32, 0, 0, 'pop');
    depth('.mission-hero .hero-inner', 154);
    depth('.hero-statement h1 > em', -38, 34);

    // Events: kinetic title and a full-image wipe, never a new flyer or crop.
    reveal('#upcoming-events h2', 920, 0, 40, -18, 0, 'words');
    reveal('#upcoming-events .flyer-calendar', 650, 120, 25, 28);
    reveal('#upcoming-events .flyer-grid > article', 1100, 80, 70, 25, 125, 'wipe');
    depth('#upcoming-events h2', 106, -26);
    depth('#upcoming-events .flyer-grid > article', -40, 24, .045);

    reveal('#faith-marquee', 680, 0, 0);
    // Where You Belong: opening lines counter-move, then land together.
    reveal('#about .eyebrow', 680, 0, 28);
    reveal('#about h2 > span', 1000, 45, 68, -70, 0, 'line');
    reveal('#about h2 > em', 1150, 145, 86, 70, 0, 'line');
    reveal('#about .button', 760, 330, 32, 0, 0, 'pop');
    depth('#about h2 > span', 114, -38);
    depth('#about h2 > em', -64, 38);

    // The typography comes first; posters arrive like a deck of cards.
    reveal('#celebrate > .eyebrow', 650, 0, 30);
    reveal('#celebrate > h2', 960, 30, 58, 0, 0, 'words');
    reveal('#celebrate .controls', 650, 170, 20, 26);
    reveal('#celebrate .gathering-card', 940, 40, 66, 0, 100, 'card');
    depth('#celebrate > h2', 100, -24);
    depth('#celebrate > .eyebrow', 55);

    // Original photographs sweep in independently and move at different speeds.
    reveal('#community .eyebrow', 680, 0, 24);
    reveal('#community h2', 1050, 50, 68, -32, 0, 'words');
    reveal('#community .heart-copy > p:not(.eyebrow)', 850, 200, 34);
    reveal('#community .fellowship-mosaic', 1150, 70, 54, 45, 0, 'wipe');
    reveal('#community .heart-panel', 1150, 125, 48, 52, 130, 'wipe');
    depth('#community h2', 112, -30);
    depth('#community .fellowship-mosaic', -65, 36, .04);
    depth('#community .heart-panel.monochrome', 48, 22, .025);
    depth('#community .heart-panel.color', -54, 42, .035);

    // A portrait wipe, word-by-word headline, and staggered biography.
    reveal('.pastoral > img', 1150, 25, 60, -40, 0, 'wipe');
    reveal('.pastoral .eyebrow', 670, 0, 24);
    reveal('.pastoral h2', 1000, 40, 48, 25, 0, 'words');
    reveal('.pastoral-bio h3', 820, 100, 34);
    reveal('.pastoral-bio p', 760, 90, 32, 0, 85);
    depth('.pastoral > img', -68, -27, .045);
    depth('.pastoral h2', 94, 25);

    // A springy icon and independently animated call to action.
    reveal('#stay-connected .text-chat-icon', 920, 0, 42, 0, 0, 'pop');
    reveal('#stay-connected h2', 1000, 70, 62, 0, 0, 'words');
    reveal('#stay-connected .text-subhead, #stay-connected .text-copy', 820, 125, 32, 0, 100);
    reveal('#stay-connected .text-signup', 740, 260, 30, 0, 0, 'pop');
    depth('#stay-connected .text-chat-icon', -46, 0, .055);
    depth('#stay-connected h2', 110);

    reveal('#visit .eyebrow', 680, 0, 25);
    reveal('#visit h2', 980, 30, 58, -24, 0, 'words');
    reveal('#visit .journey-visit-details > p', 770, 90, 30, 0, 80);
    reveal('#visit .visit-links', 680, 180, 32, 0, 0, 'pop');
    reveal('.journey-footer .journey-wordmark', 1120, 75, 94, 0, 0, 'line');
    reveal('.journey-footer .journey-bottom', 740, 180, 22);
    depth('#visit h2', 95, -25);
    depth('.journey-footer .journey-wordmark', 88, 0, .025);

    kineticWords('[data-hm-kind="words"]');

    // Reveal when content enters the viewport, including horizontally
    // scrolling cards. No scroll hijacking or layout changes.
    observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) show(entry.target);
      }
    }, { rootMargin: '0px 0px -3% 0px', threshold: 0 });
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
        if (box.height && (box.top > height + 85 || box.bottom < -85)) {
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
        if ((rect(section).top > height + 85 || rect(section).bottom < -85) && section.dataset.hmBg === 'entered')
          changes.push(() => { section.dataset.hmBg = 'ready'; });
      }
      for (const [el, info] of drift) {
        const box = rect(info.group);
        if (!box.height) continue;
        // Position is tied to scroll progress, not a timed scroll simulation.
        // At the snap position all imagery and text return to their original
        // alignment. Offscreen chapters do not need continuous style updates.
        if (box.top > height * 2 || box.bottom < -height) continue;
        const nav = mobile.matches ? 89 : 78;
        const ribbon = info.group.id === 'about' ? 70.4 : 0;
        const anchor = info.group === hero ? 0 : nav + ribbon;
        const progress = clamp((box.top - anchor) / Math.max(1, height - anchor), -1, 1);
        const strength = mobile.matches ? .58 : 1;
        const offset = progress * info.amplitude * strength;
        const side = progress * info.side * strength;
        const scale = 1 + Math.abs(progress) * info.zoom * strength;
        changes.push(() => {
          el.style.setProperty('--hm-drift', offset.toFixed(2) + 'px');
          el.style.setProperty('--hm-drift-x', side.toFixed(2) + 'px');
          el.style.setProperty('--hm-scale', scale.toFixed(4));
        });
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
