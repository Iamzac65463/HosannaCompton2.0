(() => {
  'use strict';
  const FILM = 'https://drive.google.com/file/d/1bJDXc6XqxXD-aBc8IMDeHsdG8q6D8nqb/view?usp=drivesdk';
  const EMBED = 'https://drive.google.com/file/d/1bJDXc6XqxXD-aBc8IMDeHsdG8q6D8nqb/preview';
  const END = Date.parse('2027-01-04T00:00:00-08:00');
  const SEEN = 'hosanna-year-in-review-2026-seen';
  const ABIDE_KEY = 'hosanna-promo-seen:we-abide-2027-after-year-review';
  const frames = ['worship','community','gathering'].map(name => '/assets/year-in-review-2026-' + name + '.jpg');
  const strip = document.getElementById('year-in-review');
  if (!strip) return;
  const style = document.createElement('style');
  style.textContent = `
#year-in-review{padding:23px 6%;background:#111a14;color:#f5f3e8;display:flex;align-items:center;justify-content:space-between;gap:18px;border-top:1px solid #ffffff20}
#year-in-review .yr-strip-title{font-family:Arial,sans-serif;font-weight:600;font-size:clamp(1.2rem,2.4vw,1.8rem);line-height:1.1;letter-spacing:-.04em;margin:0}
#year-in-review .yr-strip-title em{font-family:Georgia,serif;color:#c3d6bd;font-weight:400}
#year-in-review .yr-strip-actions{display:flex;gap:25px;align-items:center;flex-wrap:wrap}
#year-in-review .yr-strip-actions a,#year-in-review .yr-strip-actions button{border:0;border-bottom:1px solid currentColor;background:none;text-decoration:none;color:inherit;font:inherit;font-weight:500;padding:9px 0;min-height:44px;cursor:pointer;white-space:nowrap}
#year-in-review .yr-strip-actions button{color:#c3d6bd;font-size:.9rem}
#year-in-review :focus-visible{outline:2px solid #c3d6bd;outline-offset:4px}
#hosanna-year-review{position:fixed;inset:0;margin:0;border:0;padding:0;width:100vw;height:100dvh;max-width:none;max-height:none;overflow:auto;background:#101713;color:#f5f3ea;font:16px/1.45 Arial,sans-serif;isolation:isolate}
#hosanna-year-review[open]{display:flex;flex-direction:column;animation:yr-enter .55s ease both}
#hosanna-year-review::backdrop{background:#101713}
#hosanna-year-review *{box-sizing:border-box}
#hosanna-year-review [hidden]{display:none!important}
#hosanna-year-review .yr-cover{position:absolute;inset:0;overflow:hidden;z-index:-2;background:#17261e}
#hosanna-year-review .yr-cover img{position:absolute;inset:0;width:100%;height:100%;display:block;object-fit:cover;object-position:center;opacity:0;animation:yr-montage 18s linear infinite;filter:saturate(.8)}
#hosanna-year-review .yr-cover img:first-child{opacity:1;animation-delay:0s}
#hosanna-year-review .yr-cover img:nth-child(2){animation-delay:6s}
#hosanna-year-review .yr-cover img:nth-child(3){animation-delay:12s}
#hosanna-year-review .yr-cover:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,#101713aa 0%,#101713bb 32%,#101713ba 64%,#101713ed 100%)}
#hosanna-year-review .yr-bar{position:relative;display:flex;justify-content:space-between;align-items:center;gap:16px;padding:max(24px,env(safe-area-inset-top)) 5vw 15px;z-index:3;flex-shrink:0}
#hosanna-year-review .yr-brand{font-family:Arial,sans-serif;font-size:clamp(1.05rem,2vw,1.55rem);font-weight:800;letter-spacing:-.055em}
#hosanna-year-review .yr-close{display:grid;place-items:center;border:0;background:transparent;color:inherit;cursor:pointer;font:400 31px/1 Arial,sans-serif;width:48px;height:48px;padding:0}
#hosanna-year-review .yr-opening{position:relative;flex:1;display:flex;min-height:0;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:20px 5vw 34px}
#hosanna-year-review .yr-kicker{color:#d4e3cc;font-size:clamp(.62rem,1vw,.8rem);font-weight:600;letter-spacing:.22em;margin:0 0 22px;text-transform:uppercase}
#hosanna-year-review .yr-headline{font:700 clamp(2.9rem,8.8vw,8.3rem)/.88 Arial,sans-serif;letter-spacing:-.075em;margin:0;color:#f5f3ea;text-wrap:balance}
#hosanna-year-review .yr-headline span{display:block}
#hosanna-year-review .yr-year{font:italic 400 clamp(3rem,6.8vw,6.4rem)/1 Georgia,serif;color:#c3d6bd;letter-spacing:-.07em;margin:16px 0 32px}
#hosanna-year-review .yr-play{display:flex;align-items:center;gap:14px;background:transparent;border:0;border-bottom:2px solid #f5f3ea;color:#f5f3ea;padding:10px 0 11px;font:500 clamp(1.1rem,2vw,1.42rem)/1.2 Arial,sans-serif;letter-spacing:-.025em;cursor:pointer;min-height:44px;transition:color .2s,border-color .2s}
#hosanna-year-review .yr-play svg{width:19px;height:19px;fill:currentColor}
#hosanna-year-review .yr-play:hover,#hosanna-year-review .yr-play:focus-visible{color:#c3d6bd;border-color:#c3d6bd}
#hosanna-year-review .yr-footer{display:flex;align-items:center;justify-content:space-between;gap:12px;border-top:1px solid #f5f3ea50;margin:0 5vw;padding:16px 0 max(20px,env(safe-area-inset-bottom));color:#e2e9df;flex-shrink:0;font-size:clamp(.72rem,1.1vw,.95rem)}
#hosanna-year-review .yr-continue,#hosanna-year-review .yr-abide{background:none;border:0;border-bottom:1px solid transparent;color:inherit;font:inherit;cursor:pointer;min-height:44px;padding:9px 0}
#hosanna-year-review .yr-continue:hover,#hosanna-year-review .yr-abide:hover{border-color:currentColor}
#hosanna-year-review .yr-player{flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:11px;padding:4px 5vw 18px;background:#101713}
#hosanna-year-review .yr-player h2{font:600 clamp(1.25rem,2vw,1.75rem)/1.1 Arial,sans-serif;letter-spacing:-.04em;margin:0;color:#f5f3ea}
#hosanna-year-review .yr-screen{width:min(100%,1060px,calc((100dvh - 230px)*16/9));aspect-ratio:16/9;background:#000;position:relative}
#hosanna-year-review .yr-screen iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
#hosanna-year-review .yr-player-note{font-size:clamp(.75rem,1.2vw,.95rem);margin:3px 0 0;color:#d4e3cc;text-align:center}
#hosanna-year-review .yr-player-note a{color:inherit;text-underline-offset:3px}
#hosanna-year-review .yr-thanks{font:italic 400 clamp(1rem,2vw,1.6rem)/1.25 Georgia,serif;color:#c3d6bd;margin:4px 0;text-align:center}
#hosanna-year-review.yr-watching .yr-cover{visibility:hidden}
#hosanna-year-review.yr-watching .yr-cover img{animation-play-state:paused}
#hosanna-year-review :focus-visible{outline:2px solid #c3d6bd;outline-offset:5px}
@keyframes yr-enter{from{opacity:0}to{opacity:1}}
@keyframes yr-montage{0%{opacity:0;transform:scale(1.01)}6%,29%{opacity:1}35%,100%{opacity:0;transform:scale(1.075)}}
@media(max-width:600px){#year-in-review{padding:22px 6%;align-items:flex-start;flex-direction:column;gap:8px}#year-in-review .yr-strip-actions{gap:18px}#hosanna-year-review .yr-headline{font-size:clamp(2.65rem,10.9vw,4.8rem)}#hosanna-year-review .yr-kicker{letter-spacing:.13em;font-size:.63rem;margin-bottom:18px}#hosanna-year-review .yr-year{margin:14px 0 25px}#hosanna-year-review .yr-bar{padding-inline:6vw}#hosanna-year-review .yr-footer{margin-inline:6vw}#hosanna-year-review .yr-screen{width:100%}#hosanna-year-review .yr-player{padding-inline:3vw}#hosanna-year-review .yr-abide{display:none}}
@media(max-height:550px) and (orientation:landscape){#hosanna-year-review .yr-bar{padding-block:8px 0}#hosanna-year-review .yr-opening{padding:5px 5vw 12px}#hosanna-year-review .yr-kicker{margin-bottom:9px}#hosanna-year-review .yr-headline{font-size:clamp(2rem,7vw,4.4rem)}#hosanna-year-review .yr-year{font-size:2.7rem;margin:8px 0 12px}#hosanna-year-review .yr-footer{padding:3px 0}#hosanna-year-review .yr-player{gap:4px;padding-bottom:4px}#hosanna-year-review .yr-screen{width:min(100%,calc((100dvh - 150px)*16/9))}#hosanna-year-review .yr-thanks{display:none}}
@media(prefers-reduced-motion:reduce){#hosanna-year-review[open],#hosanna-year-review .yr-cover img{animation:none!important}#hosanna-year-review .yr-cover img:first-child{opacity:1}#hosanna-year-review .yr-cover img:not(:first-child){opacity:0}#hosanna-year-review .yr-play{transition:none}}
  `;
  document.head.append(style);
  const modal = document.createElement('dialog');
  modal.id = 'hosanna-year-review';
  modal.setAttribute('aria-label','Hosanna 2026 year in review');
  modal.innerHTML = `
<div class="yr-cover" aria-hidden="true"></div>
<div class="yr-bar"><span class="yr-brand">HOSANNA.</span><button class="yr-close" type="button" aria-label="Close year in review">×</button></div>
<div class="yr-opening">
  <p class="yr-kicker">A year of faith. Family. Purpose.</p>
  <h2 class="yr-headline" id="yr-headline"><span>LOOK WHAT</span><span>GOD HAS DONE.</span></h2>
  <p class="yr-year">2026.</p>
  <button class="yr-play" type="button"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 2.5 17 10 5 17.5Z"/></svg>Watch the film</button>
</div>
<div class="yr-player" hidden><h2 tabindex="-1">2026 — Year in Review</h2><div class="yr-screen"></div><p class="yr-player-note">Press play to begin. <a class="yr-direct" target="_blank" rel="noopener noreferrer" href="${FILM}">Open the film in Google Drive</a> if needed.</p><p class="yr-thanks">Thank you, Jesus, for 2026. Here's to 2027.</p></div>
<div class="yr-footer"><span>2026 — Year in Review</span><button class="yr-abide" type="button">21 Days of Prayer</button><button class="yr-continue" type="button">Continue to website</button></div>
  `;
  document.body.append(modal);
  const cover = modal.querySelector('.yr-cover');
  const opening = modal.querySelector('.yr-opening');
  const player = modal.querySelector('.yr-player');
  const screen = modal.querySelector('.yr-screen');
  const replay = strip.querySelector('[data-year-film]');
  const abide = strip.querySelector('[data-year-abide]');
  let previousOverflow = '', previousFocus = null, promoLoading = false, manualAbide = false;
  function loadAbide(requested = false) {
    const existing = document.getElementById('hosanna-promo');
    if (existing) {
      if (requested && !existing.open && !modal.open) {
        try { existing.showModal(); document.body.style.overflow='hidden'; } catch {}
      }
      return;
    }
    if (promoLoading) return;
    promoLoading = true;
    if (requested) try { sessionStorage.removeItem(ABIDE_KEY); } catch {}
    const script = document.createElement('script');
    script.src = '/promotion.js?v=20261228-abide';
    script.async = true;
    script.addEventListener('error',()=>{promoLoading=false});
    document.body.append(script);
  }
  function loadFrames() {
    if (cover.childElementCount) return;
    for (const src of frames) {
      const img = document.createElement('img');
      img.src = src; img.alt = ''; img.decoding = 'async';
      cover.append(img);
    }
  }
  function watch() {
    opening.hidden = true;
    player.hidden = false;
    modal.classList.add('yr-watching');
    if (!screen.querySelector('iframe')) {
      const iframe = document.createElement('iframe');
      iframe.title = 'Hosanna 2026 year-in-review film';
      iframe.allow = 'autoplay; fullscreen; picture-in-picture';
      iframe.allowFullscreen = true;
      iframe.src = EMBED;
      screen.append(iframe);
    }
    player.querySelector('h2').focus({preventScroll:true});
  }
  function openFilm(direct = false) {
    if (typeof modal.showModal !== 'function') return false;
    const existing = document.getElementById('hosanna-promo');
    if (existing?.open) existing.close();
    previousFocus = document.activeElement;
    previousOverflow = document.body.style.overflow;
    manualAbide = false;
    if (!direct) loadFrames();
    try { modal.showModal(); } catch { return false; }
    document.body.style.overflow = 'hidden';
    try { sessionStorage.setItem(SEEN,'1'); } catch {}
    if (direct) watch(); else modal.querySelector('.yr-close').focus({preventScroll:true});
    return true;
  }
  function closeFilm() { if (modal.open) modal.close(); }
  modal.querySelector('.yr-play').addEventListener('click',watch);
  modal.querySelector('.yr-close').addEventListener('click',closeFilm);
  modal.querySelector('.yr-continue').addEventListener('click',closeFilm);
  modal.querySelector('.yr-abide').addEventListener('click',()=>{manualAbide=true;closeFilm()});
  modal.addEventListener('close',()=>{
    screen.replaceChildren();
    opening.hidden=false;player.hidden=true;modal.classList.remove('yr-watching');
    cover.replaceChildren();
    document.body.style.overflow=previousOverflow;
    if(previousFocus && typeof previousFocus.focus==='function') previousFocus.focus({preventScroll:true});
    if(manualAbide) loadAbide(true);
  });
  replay?.addEventListener('click', event=>{if(openFilm(false))event.preventDefault()});
  abide?.addEventListener('click',()=>loadAbide(true));
  let seen=false;
  try { seen=sessionStorage.getItem(SEEN)==='1'; } catch {}
  // One welcome per session. Abide is available on request immediately after closing,
  // and resumes automatically on the next homepage visit or after the campaign ends.
  if(Date.now()<END && !seen) {
    if(!openFilm(false)) loadAbide();
  } else loadAbide();
})();
