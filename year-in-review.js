(() => {
  'use strict';
  const FILM = '/assets/hosanna-2026-film.mp4';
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
#hosanna-year-review{--yr-ink:#101b15;--yr-paper:#f7f4e9;--yr-sage:#c8dcba;position:fixed;inset:0;margin:0;border:0;padding:0;width:100%;height:100dvh;max-width:none;max-height:none;overflow:auto;overscroll-behavior:contain;background:radial-gradient(ellipse at 80% 16%,#324c36 0%,transparent 47%),linear-gradient(150deg,#182b20,#0b1510 65%);color:var(--yr-paper);font:16px/1.45 Arial,Helvetica,sans-serif;isolation:isolate;color-scheme:dark}
#hosanna-year-review[open]{display:flex;flex-direction:column;animation:yr-enter .4s ease both}
#hosanna-year-review::backdrop{background:#101b15}
#hosanna-year-review *{box-sizing:border-box}
#hosanna-year-review [hidden]{display:none!important}
#hosanna-year-review .yr-bar{position:relative;display:flex;justify-content:space-between;align-items:center;gap:16px;padding:max(20px,env(safe-area-inset-top)) max(5vw,env(safe-area-inset-right)) 10px max(5vw,env(safe-area-inset-left));z-index:3;flex-shrink:0}
#hosanna-year-review .yr-brand{font-family:Arial,Helvetica,sans-serif;font-size:clamp(1.12rem,2vw,1.7rem);font-weight:900;letter-spacing:-.065em}
#hosanna-year-review .yr-close{display:grid;place-items:center;border:1px solid #f7f4e94a;border-radius:50%;background:#ffffff08;color:inherit;cursor:pointer;font:300 28px/1 Arial,sans-serif;width:44px;height:44px;padding:0;transition:background .2s,border-color .2s;flex:none}
#hosanna-year-review .yr-close:hover{background:#ffffff1a;border-color:#f7f4e9}
#hosanna-year-review .yr-opening{width:100%;max-width:1500px;flex:1 0 auto;display:grid;grid-template-columns:minmax(0,.92fr) minmax(0,1fr);align-items:center;gap:clamp(28px,5vw,84px);padding:clamp(16px,3vh,42px) 5vw;margin:auto}
#hosanna-year-review .yr-copy{min-width:0;display:flex;flex-direction:column;align-items:flex-start;justify-content:center}
#hosanna-year-review .yr-edition{display:flex;gap:15px;align-items:center;margin:0 0 clamp(16px,3vh,30px);color:var(--yr-sage)}
#hosanna-year-review .yr-year{font:italic 400 clamp(2.7rem,5vw,5rem)/.85 Georgia,serif;letter-spacing:-.085em;white-space:nowrap}
#hosanna-year-review .yr-edition-label{font-size:clamp(.62rem,1vw,.82rem);font-weight:700;letter-spacing:.16em;line-height:1.4;max-width:9em;text-transform:uppercase;border-left:1px solid #c8dcba65;padding-left:15px}
#hosanna-year-review .yr-headline{font:750 clamp(2.8rem,5.65vw,6.4rem)/.96 Arial,Helvetica,sans-serif;letter-spacing:-.065em;margin:0;color:var(--yr-paper);text-wrap:balance}
#hosanna-year-review .yr-headline span{display:block}
#hosanna-year-review .yr-headline span:last-child{color:var(--yr-sage)}
#hosanna-year-review .yr-headline:focus{outline:none}
#hosanna-year-review .yr-kicker{color:#e7e9df;font-size:clamp(.97rem,1.5vw,1.23rem);font-weight:400;letter-spacing:-.01em;margin:clamp(14px,2.5vh,25px) 0 clamp(20px,3.5vh,34px)}
#hosanna-year-review .yr-play{display:flex;align-items:center;justify-content:flex-start;gap:13px;background:var(--yr-sage);border:0;border-radius:5px;color:#14231a;padding:15px 20px;font:700 clamp(1rem,1.65vw,1.2rem)/1.2 Arial,sans-serif;letter-spacing:-.025em;cursor:pointer;min-height:56px;min-width:220px;box-shadow:0 10px 32px #0003;text-align:left;transition:background .2s,transform .2s}
#hosanna-year-review .yr-play svg{width:17px;height:17px;fill:currentColor;flex:none}
#hosanna-year-review .yr-play .yr-duration{font-size:.7rem;font-weight:700;letter-spacing:.1em;margin-left:auto;padding-left:18px;white-space:nowrap;color:#354b37}
#hosanna-year-review .yr-play:hover{background:#e1edcf;transform:translateY(-2px)}
#hosanna-year-review .yr-play:active{transform:translateY(0)}
#hosanna-year-review .yr-cover{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;width:100%;max-width:780px;justify-self:end;min-width:0;align-content:center;padding:8px;background:#f7f4e90c;border:1px solid #f7f4e91f;border-radius:7px;box-shadow:0 20px 65px #0004}
#hosanna-year-review .yr-cover img{width:100%;height:auto;display:block;aspect-ratio:16/9;object-fit:cover;object-position:center;border-radius:2px;background:#15251a}
#hosanna-year-review .yr-cover img:first-child{grid-column:1/-1}
#hosanna-year-review .yr-cover img:nth-child(n+2){aspect-ratio:2.25;object-position:center 45%}
#hosanna-year-review .yr-footer{display:flex;align-items:center;justify-content:space-between;gap:16px;border-top:1px solid #f7f4e92e;margin:0 5vw;padding:9px 0 max(12px,env(safe-area-inset-bottom));color:#e2e9df;flex-shrink:0;font-size:clamp(.83rem,1.1vw,.97rem)}
#hosanna-year-review .yr-footer .yr-continue{margin-left:auto}
#hosanna-year-review .yr-continue,#hosanna-year-review .yr-abide{background:none;border:0;border-bottom:1px solid transparent;color:inherit;font:inherit;cursor:pointer;min-height:44px;padding:9px 0}
#hosanna-year-review .yr-continue:hover,#hosanna-year-review .yr-abide:hover{border-color:currentColor}
#hosanna-year-review .yr-player{flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:11px;padding:4px 5vw 18px;background:#101713}
#hosanna-year-review .yr-player h2{font:600 clamp(1.25rem,2vw,1.75rem)/1.1 Arial,sans-serif;letter-spacing:-.04em;margin:0;color:#f5f3ea}
#hosanna-year-review.yr-watching .yr-cover{visibility:hidden}
#hosanna-year-review :focus-visible{outline:2px solid var(--yr-sage);outline-offset:5px}
@keyframes yr-enter{from{opacity:0}to{opacity:1}}
@media(min-width:761px) and (max-height:690px){#hosanna-year-review .yr-cover{width:min(100%,calc((100dvh - 150px)*1.22))}#hosanna-year-review .yr-opening{padding-block:15px}#hosanna-year-review .yr-headline{font-size:clamp(2.6rem,5.3vw,4.65rem)}}
@media(max-width:760px){#year-in-review{padding:22px 6%;align-items:flex-start;flex-direction:column;gap:8px}#year-in-review .yr-strip-actions{gap:18px}#hosanna-year-review .yr-bar{padding:max(14px,env(safe-area-inset-top)) 6vw 8px}#hosanna-year-review .yr-opening{grid-template-columns:minmax(0,1fr);justify-items:stretch;align-content:center;gap:clamp(18px,3vh,28px);padding:12px 6vw 22px;max-width:570px}#hosanna-year-review .yr-cover{grid-row:1;justify-self:stretch;max-width:none;gap:5px;padding:5px}#hosanna-year-review .yr-cover img:first-child{aspect-ratio:1.86}#hosanna-year-review .yr-cover img:nth-child(n+2){aspect-ratio:2.55}#hosanna-year-review .yr-edition{margin:0 0 14px;gap:11px}#hosanna-year-review .yr-year{font-size:clamp(2.3rem,10vw,3.7rem)}#hosanna-year-review .yr-edition-label{font-size:.65rem;padding-left:11px}#hosanna-year-review .yr-headline{font-size:clamp(2.25rem,10.7vw,4.3rem)}#hosanna-year-review .yr-kicker{font-size:.98rem;margin:12px 0 20px}#hosanna-year-review .yr-play{width:100%;padding:15px 17px;min-height:54px}#hosanna-year-review .yr-footer{margin-inline:6vw;padding-top:5px}#hosanna-year-review .yr-abide{display:none}#hosanna-year-review .yr-footer .yr-continue{margin:0 auto;font-weight:500;text-underline-offset:4px;text-decoration:underline;text-decoration-color:#f7f4e965}}
@media(max-width:760px) and (max-height:730px){#hosanna-year-review .yr-opening{gap:16px;padding-block:8px 14px}#hosanna-year-review .yr-cover img:nth-child(n+2){display:none}#hosanna-year-review .yr-edition{margin-bottom:10px}#hosanna-year-review .yr-kicker{margin:10px 0 15px}}
@media(max-width:760px) and (max-height:560px){#hosanna-year-review .yr-cover img:first-child{aspect-ratio:2.7}}
@media(max-height:550px) and (orientation:landscape){#hosanna-year-review .yr-bar{padding-block:8px 0}#hosanna-year-review .yr-opening{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:20px;max-width:none;padding:8px 5vw}#hosanna-year-review .yr-cover{grid-row:auto;width:100%;max-width:none}#hosanna-year-review .yr-cover img:nth-child(n+2){display:none}#hosanna-year-review .yr-cover img:first-child{aspect-ratio:16/9}#hosanna-year-review .yr-edition{margin-bottom:8px}#hosanna-year-review .yr-year{font-size:2.5rem}#hosanna-year-review .yr-headline{font-size:clamp(1.9rem,4.8vw,3.35rem)}#hosanna-year-review .yr-kicker{margin:8px 0 12px;font-size:.9rem}#hosanna-year-review .yr-play{width:auto;min-height:44px;padding:10px 15px}#hosanna-year-review .yr-footer{padding-block:2px}}
@media(prefers-reduced-motion:reduce){#hosanna-year-review[open]{animation:none!important}#hosanna-year-review .yr-play,#hosanna-year-review .yr-close{transition:none}}
/* Native theatre view: no iframe, no branding overlays, preserve the whole frame. */
#hosanna-year-review.yr-watching{background:#000;overflow:hidden}
#hosanna-year-review.yr-watching .yr-bar{position:absolute;inset:0 0 auto 0;pointer-events:none;padding:max(10px,env(safe-area-inset-top)) max(12px,env(safe-area-inset-right)) 0 max(12px,env(safe-area-inset-left));justify-content:flex-end;z-index:4}
#hosanna-year-review.yr-watching .yr-brand,#hosanna-year-review.yr-watching .yr-footer{display:none}
#hosanna-year-review.yr-watching .yr-close{pointer-events:auto;text-shadow:0 1px 8px #000;background:#0007;border-radius:0}
#hosanna-year-review.yr-watching .yr-player{position:absolute;inset:0;display:block;padding:0;background:#000;min-height:100%}
#hosanna-year-review.yr-watching .yr-screen{position:absolute;inset:0;width:100%;height:100%;aspect-ratio:auto;background:#000}
#hosanna-year-review .yr-screen video{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#000;display:block}
#hosanna-year-review .yr-outro,#hosanna-year-review .yr-video-error{position:absolute;inset:0;z-index:2;background:linear-gradient(180deg,#101713ec,#101713f9);color:#f5f3ea;display:flex;align-items:center;justify-content:center;text-align:center;flex-direction:column;padding:5vw;gap:18px}
#hosanna-year-review .yr-outro h2{font:italic 400 clamp(2.5rem,7vw,5.75rem)/.98 Georgia,serif;color:#c3d6bd;letter-spacing:-.05em;max-width:950px}
#hosanna-year-review .yr-outro p{margin:0;color:#f5f3ea;font-size:clamp(1rem,2vw,1.5rem)}
#hosanna-year-review .yr-outro-actions{display:flex;flex-wrap:wrap;justify-content:center;gap:25px}
#hosanna-year-review .yr-outro button,#hosanna-year-review .yr-video-error button{min-height:44px;border:0;background:none;color:inherit;border-bottom:1px solid currentColor;padding:10px 0;font:inherit;cursor:pointer}
#hosanna-year-review .yr-video-error p{margin:0;max-width:460px;color:#f5f3ea;line-height:1.5}
#hosanna-year-review .yr-close:focus-visible{outline:2px solid #c3d6bd}

  `;
  document.head.append(style);
  const modal = document.createElement('dialog');
  modal.id = 'hosanna-year-review';
  modal.setAttribute('aria-label','Hosanna 2026 year in review');
  modal.innerHTML = `
<div class="yr-bar"><span class="yr-brand">HOSANNA.</span><button class="yr-close" type="button" aria-label="Close year in review">×</button></div>
<div class="yr-opening">
  <div class="yr-copy">
    <div class="yr-edition"><span class="yr-year">2026.</span><span class="yr-edition-label">Year in review</span></div>
    <h2 class="yr-headline" id="yr-headline" tabindex="-1" autofocus><span>Look what</span><span>God has done.</span></h2>
    <p class="yr-kicker">A year of faith, family and purpose.</p>
    <button class="yr-play" type="button"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 2.5 17 10 5 17.5Z"/></svg><span>Watch the film</span><span class="yr-duration">3 MIN</span></button>
  </div>
  <div class="yr-cover" aria-hidden="true"></div>
</div>
<div class="yr-player" hidden>
  <div class="yr-screen"></div>
  <div class="yr-outro" hidden><h2>Thank you, Jesus,<br>for 2026.</h2><p>Here's to 2027.</p><div class="yr-outro-actions"><button class="yr-rewatch" type="button">Watch again</button><button class="yr-return" type="button">Continue to website</button></div></div>
  <div class="yr-video-error" hidden><p>The film couldn't load. Please try again.</p><button class="yr-retry" type="button">Retry playback</button><button class="yr-error-close" type="button">Continue to website</button></div>
</div>
<div class="yr-footer"><button class="yr-abide" type="button">21 Days of Prayer</button><button class="yr-continue" type="button">Continue to website</button></div>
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
    for (const src of [frames[1],frames[0],frames[2]]) {
      const img = document.createElement('img');
      img.src = src; img.alt = ''; img.decoding = 'async'; img.width = 1286; img.height = 722; if (src === frames[1]) img.fetchPriority = 'high';
      cover.append(img);
    }
  }
  const outro = modal.querySelector('.yr-outro');
  const videoError = modal.querySelector('.yr-video-error');
  let currentVideo = null;
  function watch() {
    opening.hidden = true;
    player.hidden = false;
    outro.hidden = true;
    videoError.hidden = true;
    modal.classList.add('yr-watching');
    if (!currentVideo) {
      const video = document.createElement('video');
      video.controls = true;
      video.playsInline = true;
      video.preload = 'auto';
      video.setAttribute('aria-label','Hosanna 2026 year-in-review film');
      video.poster = frames[0];
      video.src = FILM;
      video.addEventListener('ended',()=>{
        outro.hidden = false;
        modal.querySelector('.yr-rewatch').focus({preventScroll:true});
      });
      video.addEventListener('error',()=>{
        videoError.hidden = false;
        modal.querySelector('.yr-retry').focus({preventScroll:true});
      });
      screen.append(video);
      currentVideo = video;
    }
    if(currentVideo.ended) currentVideo.currentTime=0;
    const play = currentVideo.play();
    if (play) play.catch(()=>{/* The native play control remains available if autoplay is blocked. */});
    currentVideo.focus({preventScroll:true});
  }
  function clearVideo() {
    if (currentVideo) {
      currentVideo.pause();
      currentVideo.removeAttribute('src');
      currentVideo.load();
      currentVideo = null;
    }
    screen.replaceChildren();
    outro.hidden=true;
    videoError.hidden=true;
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
    if (direct) watch(); else modal.querySelector('.yr-headline').focus({preventScroll:true});
    return true;
  }
  function closeFilm() { if (modal.open) modal.close(); }
  modal.querySelector('.yr-play').addEventListener('click',watch);
  modal.querySelector('.yr-rewatch').addEventListener('click',watch);
  modal.querySelector('.yr-retry').addEventListener('click',()=>{clearVideo();watch()});
  modal.querySelector('.yr-return').addEventListener('click',closeFilm);
  modal.querySelector('.yr-error-close').addEventListener('click',closeFilm);
  modal.querySelector('.yr-close').addEventListener('click',closeFilm);
  modal.querySelector('.yr-continue').addEventListener('click',closeFilm);
  modal.querySelector('.yr-abide').addEventListener('click',()=>{manualAbide=true;closeFilm()});
  modal.addEventListener('close',()=>{
    clearVideo();
    opening.hidden=false;player.hidden=true;modal.classList.remove('yr-watching');
    cover.replaceChildren();
    document.body.style.overflow=previousOverflow;
    if(previousFocus && typeof previousFocus.focus==='function') previousFocus.focus({preventScroll:true});
    if(manualAbide) loadAbide(true);
  });
  replay?.addEventListener('click', event=>{if(openFilm(true))event.preventDefault()});
  abide?.addEventListener('click',()=>loadAbide(true));
  let seen=false;
  try { seen=sessionStorage.getItem(SEEN)==='1'; } catch {}
  // One welcome per session. Abide is available on request immediately after closing,
  // and resumes automatically on the next homepage visit or after the campaign ends.
  if(Date.now()<END && !seen) {
    if(!openFilm(false)) loadAbide();
  } else loadAbide();
})();
