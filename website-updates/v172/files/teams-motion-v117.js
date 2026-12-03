(() => {
 'use strict';
 const body = document.body;
 if (!body?.classList.contains('teams-page-v103')) return;
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 const enabled = () => !reduced.matches && !body.classList.contains('motion-off');
 const clamp = value => Math.max(0,Math.min(1,value));
 const demo = document.querySelector('[data-lead-demo]');
 const stages = ['overview','person','assign'];
 const wrapper = demo?.closest('.td-lead-scroll-v117');
 const scrollCopy = demo?.querySelector('[data-lead-scroll-copy]');
 let progressBar, positionLabel;
 let pinned = false, stickyTop = 96, run = 800, queued = false, layoutWidth = 0;
 let manualUntil = 0, manualTarget = null;
 let revealObserver;
 const revealed = new WeakSet();
 const revealTargets = [...document.querySelectorAll('.td-opening-copy,.td-opening-photo,.td-heading,.td-team-takeaway>div,.td-dealer-intro,.td-role-lines>div,[data-staff-demo],.td-closing-inner')];
 const headerHeight = () => document.querySelector('.site-navigation-v31')?.getBoundingClientRect().height || 80;
 const showReveal = element => {
  revealed.add(element);
  element.classList.add('is-in-v117');
  revealObserver?.unobserve(element);
 };
 const configureReveals = () => {
  revealObserver?.disconnect();
  if (!enabled() || !('IntersectionObserver' in window)) {
   revealTargets.forEach(showReveal);
   return;
  }
  revealObserver = new IntersectionObserver(entries => {
   entries.forEach(entry => { if (entry.isIntersecting) showReveal(entry.target); });
  },{threshold:.08,rootMargin:'0px 0px -5% 0px'});
  revealTargets.forEach((element,index) => {
   element.dataset.tdRevealV117 = element.matches('.td-opening-photo') ? 'photo' : 'copy';
   element.style.setProperty('--td-reveal-delay',element.matches('.td-role-lines>div,.td-team-takeaway>div') ? `${index % 2 * 80}ms` : '0ms');
   if (revealed.has(element) || element.getBoundingClientRect().top < innerHeight * .88) showReveal(element);
   else revealObserver.observe(element);
  });
  if (!body.classList.contains('td-motion-ready-v117')) body.classList.add('td-motion-ready-v117');
 };
 if (wrapper) {
  const hint = demo.querySelector('[data-lead-scroll-hint]');
  if (hint) {
   progressBar = document.createElement('span');
   progressBar.className = 'td-scroll-meter-v117';
   progressBar.setAttribute('aria-hidden','true');
   progressBar.append(document.createElement('i'));
   positionLabel = document.createElement('span');
   positionLabel.className = 'td-scroll-position-v117';
   positionLabel.setAttribute('aria-hidden','true');
   positionLabel.textContent = '1 / 3';
   hint.append(progressBar,positionLabel);
  }
 }
 const measure = () => {
  wrapper.classList.add('is-measuring');
  const width = demo.querySelector('.td-lead-tabs')?.clientWidth || demo.clientWidth;
  let panelHeight = 0;
  const panels = [...demo.querySelectorAll('.td-lead-panel')];
  panels.forEach(panel => {
   const hidden = panel.hidden;
   const style = panel.getAttribute('style');
   panel.hidden = false;
   Object.assign(panel.style,{position:'absolute',visibility:'hidden',width:`${width}px`,height:'auto',minHeight:'0',maxHeight:'none'});
   panelHeight = Math.max(panelHeight,panel.getBoundingClientRect().height);
   panel.hidden = hidden;
   if (style === null) panel.removeAttribute('style'); else panel.setAttribute('style',style);
  });
  const chrome = ['.td-appbar','.td-lead-tabs','.td-demo-note'].reduce((total,selector) => total + (demo.querySelector(selector)?.getBoundingClientRect().height || 0),2);
  wrapper.classList.remove('is-measuring');
  return {panel:Math.ceil(panelHeight),total:Math.ceil(panelHeight+chrome)};
 };
 const formIsActive = () => demo?.contains(document.activeElement) && document.activeElement.matches('input,select,textarea');
 const storyStart = () => wrapper.getBoundingClientRect().top + scrollY - stickyTop;
 const requestStage = name => {
  if (demo.dataset.leadActive !== name) demo.dispatchEvent(new CustomEvent('td:request-stage',{detail:{name}}));
 };
 const update = () => {
  queued = false;
  if (!wrapper) return;
  if (demo.dataset.leadLayout === 'compact') {
   const index = stages.indexOf(demo.dataset.leadActive);
   demo.style.setProperty('--td-story-progress', String(Math.max(0,index) / 2));
   return;
  }
  let amount = 0, index = 0;
  if (pinned) {
   amount = clamp((scrollY-storyStart())/run);
   index = Math.min(2,Math.floor(amount*3));
  } else {
   demo.querySelectorAll('.td-lead-panel').forEach((panel,i) => {
    if (panel.getBoundingClientRect().top <= headerHeight() + innerHeight*.28) index = i;
   });
   amount = index / 2;
  }
  demo.style.setProperty('--td-story-progress',amount.toFixed(4));
  const manualPending = performance.now() < manualUntil && (manualTarget === null || Math.abs(scrollY-manualTarget)>4);
  if (!manualPending && !formIsActive()) requestStage(stages[index]);
  if (positionLabel) positionLabel.textContent = `${Math.max(0,stages.indexOf(demo.dataset.leadActive)) + 1} / 3`;
 };
 const schedule = () => { if (!queued) {queued=true;requestAnimationFrame(update);} };
 const configure = () => {
  configureReveals();
  if (!wrapper) return;
  stickyTop = Math.ceil(headerHeight()+12);
  wrapper.style.setProperty('--td-sticky-top',`${stickyTop}px`);
  // Flow panels already have their natural height. Measuring them in place can
  // shrink the page while Safari is expanding its browser toolbar.
  const size = enabled() && innerWidth >= 1000 ? measure() : null;
  pinned = Boolean(size && size.total + stickyTop + 18 <= innerHeight);
  wrapper.classList.toggle('is-pinned',pinned);
  run = Math.max(800,Math.round(innerHeight*1.15));
  if (size) {
   wrapper.style.setProperty('--td-panel-height',`${size.panel}px`);
   wrapper.style.setProperty('--td-run-height',`${size.total+run}px`);
  }
  const mode = pinned ? 'pinned' : innerWidth < 1000 ? 'compact' : 'flow';
  wrapper.classList.toggle('is-flow',mode === 'flow');
  if (scrollCopy) scrollCopy.textContent = mode === 'compact' ? 'Choose a view above.' : 'Scroll to explore, or choose a view.';
  if (demo.dataset.leadLayout !== mode) demo.dispatchEvent(new CustomEvent('td:layout',{detail:{mode}}));
  layoutWidth = innerWidth;
  schedule();
 };
 const resize = () => {
  if (innerWidth < 1000 && innerWidth === layoutWidth) {schedule();return;}
  configure();
 };
 demo?.addEventListener('td:stagechange',event => {
  const {name,source} = event.detail;
  const index = stages.indexOf(name);
  if (positionLabel) positionLabel.textContent = `${index+1} / 3`;
  if (source !== 'manual' || index < 0) return;
  if (demo.dataset.leadLayout === 'compact') {
   const tabs = demo.querySelector('.td-lead-tabs');
   if (tabs.getBoundingClientRect().top < headerHeight()) tabs.scrollIntoView({block:'start',behavior:'instant'});
   schedule();
   return;
  }
  manualUntil = performance.now()+1000;
  const panel = demo.querySelector(`#lead103-${name}`);
  const target = pinned ? storyStart()+run*(index+.12)/3 : panel.getBoundingClientRect().top+scrollY-headerHeight()-(demo.querySelector('.td-lead-tabs')?.offsetHeight || 0)-20;
  manualTarget = Math.max(0,target);
  window.scrollTo({top:manualTarget,behavior:enabled()?'smooth':'auto'});
 });
 demo?.addEventListener('submit',() => requestAnimationFrame(configure));
 demo?.addEventListener('pointerup',event => {
  if (event.target.matches('textarea')) requestAnimationFrame(configure);
 });
 addEventListener('scroll',schedule,{passive:true});
 addEventListener('resize',resize);
 demo?.addEventListener('td:fit-change',configure);
 addEventListener('pageshow',configure);
 addEventListener('hashchange',schedule);
 document.addEventListener('focusin',event => {
  const target = event.target.closest('[data-td-reveal-v117]');
  if (target) showReveal(target);
 });
 document.addEventListener('focusout',schedule);
 reduced.addEventListener('change',configure);
 new MutationObserver(configure).observe(body,{attributes:true,attributeFilter:['class']});
 document.fonts?.ready.then(configure);
 configure();
})();
