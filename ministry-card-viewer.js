/* Two-stage card interaction: first activate to enlarge, then activate the
   enlarged front to flip. Move the actual card, not a copy: existing ministry
   links, form handling, IDs, focus and original artwork are preserved. */
(() => {
  'use strict';
  const celebrate = document.getElementById('celebrate');
  const rail = celebrate?.querySelector('.celebrate-rail');
  if (!rail) return;
  const cards = [...rail.querySelectorAll('.gathering-card')];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const canModal = typeof HTMLDialogElement !== 'undefined' && typeof HTMLDialogElement.prototype.showModal === 'function';
  let viewer, panel, hint, dismiss;
  let active = null, phase = 'idle', anim = null, readyAt = 0, savedOverflow = '';
  let inlineOpen = null;

  function flip(cardRoot, stage, on, focus) {
    const front = stage.querySelector('.gathering-poster');
    const back = stage.querySelector('.card-back');
    const button = front.querySelector('.card-open');
    cardRoot.classList.toggle('is-flipped',on);
    button.setAttribute('aria-expanded',String(on));
    front.inert = on;
    if (on) front.setAttribute('aria-hidden','true');
    else front.removeAttribute('aria-hidden');
    back.inert = !on;
    back.setAttribute('aria-hidden',String(!on));
    if (focus) (on ? back.querySelector('.card-close') : button).focus({preventScroll:true});
  }
  function inlineFlip(card, stage) {
    if (inlineOpen && inlineOpen.card !== card) flip(inlineOpen.card,inlineOpen.stage,false,false);
    inlineOpen = {card,stage};
    readyAt = performance.now() + 450;
    flip(card,stage,true,true);
  }
  function originTransform(origin, target) {
    const dx = origin.left + origin.width/2 - (target.left + target.width/2);
    const dy = origin.top + origin.height/2 - (target.top + target.height/2);
    const factor = Math.max(.1, Math.min(origin.width/target.width,origin.height/target.height));
    return 'translate3d('+dx+'px,'+dy+'px,0) scale('+factor+')';
  }
  function animatePanel(keyframes, duration, done, easing) {
    anim?.cancel();
    if (motion.matches || !panel.animate) { done(); return; }
    anim = panel.animate(keyframes,{duration,easing,fill:'both'});
    const current = anim;
    current.finished.then(() => {
      if (anim !== current) return;
      current.cancel(); anim=null; done();
    }).catch(()=>{});
  }
  function restoreCard() {
    if (!active) return;
    const {card,stage,placeholder,button,label,controls,oldHasPopup,oldDescription} = active;
    anim?.cancel(); anim=null;
    flip(panel,stage,false,false);
    placeholder.replaceWith(stage);
    card.classList.remove('viewer-source');
    button.setAttribute('aria-label',label);
    button.setAttribute('aria-expanded','false');
    button.setAttribute('aria-controls',controls);
    if (oldHasPopup === null) button.removeAttribute('aria-haspopup');
    else button.setAttribute('aria-haspopup',oldHasPopup);
    if (oldDescription === null) button.removeAttribute('aria-describedby');
    else button.setAttribute('aria-describedby',oldDescription);
    document.body.style.overflow=savedOverflow;
    viewer.classList.remove('viewer-entering','viewer-leaving');
    active=null; phase='idle';
    if (viewer.open) viewer.close();
    button.focus({preventScroll:true});
  }
  function closeViewer() {
    if (!active || phase === 'closing') return;
    const {placeholder,stage}=active;
    phase='closing';
    viewer.classList.remove('viewer-entering');
    viewer.classList.add('viewer-leaving');
    dismiss.focus({preventScroll:true});
    // Restore the normal front while the card returns to its original slot.
    flip(panel,stage,false,false);
    const source=placeholder.getBoundingClientRect();
    const current=panel.getBoundingClientRect();
    const end=source.width && source.height ? originTransform(source,current) : 'scale(.85)';
    animatePanel([{transform:'none',opacity:1},{transform:end,opacity:.35}],360,restoreCard,'cubic-bezier(.4,0,.2,1)');
  }
  function openViewer(card, stage, button) {
    if (!canModal || !viewer) { inlineFlip(card,stage); return; }
    if (active || phase !== 'idle') return;
    const source=stage.getBoundingClientRect();
    const placeholder=document.createElement('div');
    placeholder.className='card-stage-placeholder';
    placeholder.style.height=stage.offsetHeight+'px';
    placeholder.setAttribute('aria-hidden','true');
    const label=button.getAttribute('aria-label') || 'Open ministry card';
    const name=stage.querySelector('.card-info h4')?.textContent.trim() || 'Ministry';
    active={card,stage,placeholder,button,label,controls:button.getAttribute('aria-controls') || '',oldHasPopup:button.getAttribute('aria-haspopup'),oldDescription:button.getAttribute('aria-describedby')};
    phase='opening';
    stage.replaceWith(placeholder);
    card.classList.add('viewer-source');
    panel.append(stage);
    viewer.setAttribute('aria-label',name+' — enlarged card');
    button.setAttribute('aria-label','Flip '+name+' card to see details');
    button.removeAttribute('aria-haspopup');
    button.setAttribute('aria-controls',stage.querySelector('.card-back').id);
    button.setAttribute('aria-describedby','ministry-card-hint');
    button.setAttribute('aria-expanded','false');
    hint.textContent='Tap again to flip';
    viewer.classList.remove('viewer-leaving');
    viewer.classList.add('viewer-entering');
    savedOverflow=document.body.style.overflow;
    document.body.style.overflow='hidden';
    try {
      viewer.showModal();
    } catch {
      restoreCard();
      inlineFlip(card,stage);
      return;
    }
    button.focus({preventScroll:true});
    const target=panel.getBoundingClientRect();
    const start=originTransform(source,target);
    animatePanel([{transform:start,opacity:.92},{transform:'none',opacity:1}],430,()=>{
      if (phase!=='opening') return;
      phase='front';
      viewer.classList.remove('viewer-entering');
    },'cubic-bezier(.16,.85,.27,1)');
  }

  if (canModal) {
    viewer=document.createElement('dialog');
    viewer.id='ministry-card-viewer';
    viewer.setAttribute('aria-describedby','ministry-card-hint');
    viewer.innerHTML='<div class="viewer-card gathering-card"></div><button type="button" class="viewer-close" aria-label="Close enlarged card">×</button><p class="viewer-hint" id="ministry-card-hint" aria-live="polite">Tap again to flip</p>';
    celebrate.append(viewer);
    panel=viewer.querySelector('.viewer-card');
    hint=viewer.querySelector('.viewer-hint');
    dismiss=viewer.querySelector('.viewer-close');
    dismiss.addEventListener('click',closeViewer);
    viewer.addEventListener('cancel',event=>{event.preventDefault();closeViewer()});
    viewer.addEventListener('close',()=>{if(active)restoreCard()});
    viewer.addEventListener('click',event=>{
      if (event.target!==viewer) return;
      const box=viewer.getBoundingClientRect();
      if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom) closeViewer();
    });
  }
  for (const card of cards) {
    const stage=card.querySelector('.card-stage');
    const front=stage.querySelector('.gathering-poster');
    const button=front.querySelector('.card-open');
    const back=stage.querySelector('.card-back');
    if (canModal) {
      button.setAttribute('aria-haspopup','dialog');
      button.setAttribute('aria-controls','ministry-card-viewer');
    }
    button.addEventListener('click',()=>{
      if (!active) { openViewer(card,stage,button); return; }
      if (active.card!==card || phase!=='front') return;
      phase='back';
      hint.textContent='Viewing card details';
      readyAt=performance.now()+(motion.matches?0:450);
      flip(panel,stage,true,true);
    });
    back.addEventListener('click',event=>{
      // Don't let taps landing during the flip accidentally activate a form.
      if(performance.now()<readyAt && event.detail>0){
        event.preventDefault();event.stopImmediatePropagation();
      }
    },true);
    back.querySelector('.card-close').addEventListener('click',()=>{
      if(active && active.card===card && phase==='back'){
        phase='front';
        hint.textContent='Tap again to flip';
        flip(panel,stage,false,true);
      } else if(inlineOpen?.card===card){
        flip(card,stage,false,true);inlineOpen=null;
      }
    });
  }
  rail.addEventListener('keydown',event=>{
    if(event.key==='Escape' && inlineOpen){
      event.preventDefault();
      flip(inlineOpen.card,inlineOpen.stage,false,true);
      inlineOpen=null;
    }
  });
})();
