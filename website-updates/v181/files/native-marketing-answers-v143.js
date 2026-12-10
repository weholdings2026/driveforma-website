(() => {
  'use strict';
  const root = document.querySelector('[data-nwfa143]');
  if (!root || root.dataset.nwfa143Ready === 'true') return;
  const tabs = [...root.querySelectorAll('[data-nwfa143-tab]')];
  const panels = [...root.querySelectorAll('[data-nwfa143-panel]')];
  const tablist = root.querySelector('.nwfa143-tabs');
  const track = root.querySelector('[data-answer-track-v153]');
  if (tabs.length !== 3 || panels.length !== 3 || !tablist) return;
  const frame = root.querySelector('[data-nwfa143-device-frame]');
  const editorSlots = panels.map(panel => panel.querySelector('[data-answer-editor-slot]'));
  const devices = [...root.querySelectorAll('[data-nwfa143-device], [data-editor-layout]')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (value, low, high) => Math.max(low, Math.min(high, value));
  const fadeDistance = 120;
  const ease = value => { const t = clamp(value, 0, 1); return t * t * (3 - 2 * t); };
  let navTop = 100, compact = false, pinned = false, stage = 0;
  let active = 0, offset = 0, starts = [], overflows = [], lengths = [], travel = 0;
  let pending = false, layoutPending = false, manual = null, editingHold = null, resizeHold = null;

  tablist.setAttribute('role', 'navigation');
  tablist.setAttribute('aria-label', 'Marketing questions');
  tablist.removeAttribute('aria-orientation');
  tabs.forEach(tab => {
    tab.setAttribute('role', 'button');
    tab.removeAttribute('aria-selected');
  });
  panels.forEach(panel => {
    panel.hidden = false;
    panel.inert = false;
    panel.setAttribute('role', 'region');
  });

  function chooseTab(index, contentOffset = 0, focus = false, opacity = 1, shift = 0) {
    active = index;
    offset = pinned ? clamp(contentOffset, 0, overflows[index] || 0) : 0;
    tabs.forEach((tab, i) => {
      if (i === index) tab.setAttribute('aria-current', 'step');
      else tab.removeAttribute('aria-current');
      tab.tabIndex = i === index ? 0 : -1;
    });
    panels.forEach((panel, i) => {
      panel.classList.toggle('is-active', i === index);
      panel.hidden = pinned && i !== index;
      panel.inert = pinned && i !== index;
    });
    root.style.setProperty('--answer-offset-v153', -offset + 'px');
    root.style.setProperty('--answer-opacity-v154', String(opacity));
    root.style.setProperty('--answer-drift-v154', shift + 'px');
    root.dataset.answerFadeV154 = opacity < .999 ? 'fading' : 'read';
    root.dataset.answerStepV153 = String(index + 1);
    if (focus) tabs[index].focus({ preventScroll: true });
  }
  function inTrack() {
    if (!track) return false;
    const rect = track.getBoundingClientRect();
    return rect.top <= navTop && rect.bottom >= navTop + stage;
  }
  function layout(preserve = true) {
    const headerHeight = document.querySelector('.site-navigation-v31')?.getBoundingClientRect().height || 88;
    navTop = Math.ceil(headerHeight + 12);
    const available = Math.floor(innerHeight - navTop - 20);
    const wasPinned = pinned;
    const oldStage = stage, oldLengths = lengths.join(','), oldActive = active, oldOffset = offset;
    pinned = !!track && innerWidth > 900 && !reduced.matches && available >= 500;
    compact = !pinned && (innerWidth <= 760 || innerHeight < 620);
    root.classList.toggle('is-scroll-pinned-v153', pinned);
    root.classList.toggle('is-scroll-flow-v152', !pinned);
    root.classList.toggle('is-compact-v152', compact);
    root.style.setProperty('--nwfa143-nav-top', navTop + 'px');
    root.style.setProperty('--nwfa143-topicbar-height', Math.ceil(compact ? tablist.getBoundingClientRect().height : 0) + 'px');
    root.dataset.answerMotionV153 = pinned ? 'scroll' : 'flow';
    if (pinned) {
      stage = available;
      root.style.setProperty('--answer-stage-v153', stage + 'px');
      root.style.setProperty('--answer-offset-v153', '0px');
      root.classList.add('is-measuring-v153');
      const heights = panels.map(panel => Math.ceil(Math.max(panel.scrollHeight, panel.getBoundingClientRect().height)));
      root.classList.remove('is-measuring-v153');
      overflows = heights.map(height => Math.max(0, height - stage));
      const readingDistance = clamp(stage * .75, 420, 650);
      lengths = overflows.map((overflow, index) => {
        const previewOpen = panels[index].querySelector('[data-answer-listing-preview]:not([hidden])');
        const readingRoom = index === 0 || previewOpen ? readingDistance : 0;
        return overflow + fadeDistance * 2 + readingRoom;
      });
      travel = 0;
      starts = lengths.map(length => { const start = travel; travel += length; return start; });
      root.style.setProperty('--answer-track-v153', stage + travel + 'px');
      if (manual) {
        const nextOffset = Math.min(manual.offset || 0, overflows[manual.index]);
        const nextTarget = scrollY + track.getBoundingClientRect().top - navTop + starts[manual.index]
          + (manual.lead || 0) + nextOffset;
        if (Math.abs(nextTarget - manual.target) > 1) {
          manual.offset = nextOffset;
          manual.target = nextTarget;
          window.scrollTo({ top: nextTarget, behavior: 'instant' });
        }
      }
      if (preserve && wasPinned && (oldStage !== stage || oldLengths !== lengths.join(',')) && inTrack() && !manual) {
        resizeHold = { index: oldActive, offset: Math.min(oldOffset, overflows[oldActive]), y: scrollY };
      }
    } else {
      stage = 0;
      root.style.removeProperty('--answer-stage-v153');
      root.style.removeProperty('--answer-track-v153');
      root.style.setProperty('--answer-offset-v153', '0px');
      manual = null;
      resizeHold = null;
      panels.forEach(panel => { panel.hidden = false; panel.inert = false; });
    }
  }
  function chooseDevice(index, device) {
    if (frame.parentElement !== editorSlots[index]) editorSlots[index].append(frame);
    const desktop = device === 'desktop';
    frame.dataset.device = device;
    frame.setAttribute('aria-label', 'Marketing ' + device + ' layout');
    devices.forEach(button => {
      const selected = panels[index].contains(button)
        && (button.dataset.nwfa143Device || button.dataset.editorLayout) === device;
      button.setAttribute('aria-pressed', String(selected));
    });
    frame.querySelectorAll('[data-nwfa143-desktop-only]').forEach(node => { node.hidden = !desktop; });
    frame.querySelectorAll('[data-nwfa143-phone-only]').forEach(node => { node.hidden = desktop; });
  }
  function flowTopOffset() {
    return navTop + (compact ? tablist.getBoundingClientRect().height + 16 : 12);
  }
  function scrollPinned(index, nextOffset, focus = false) {
    const target = scrollY + track.getBoundingClientRect().top - navTop
      + starts[index] + fadeDistance + nextOffset;
    manual = { index, target, offset: nextOffset, lead: fadeDistance };
    chooseTab(index, nextOffset, focus);
    window.scrollTo({ top: target, behavior: 'instant' });
  }
  function selectTopic(index, focus = false) {
    if (index === 0 && frame.parentElement !== editorSlots[0]) chooseDevice(0, frame.dataset.device);
    layout(false);
    editingHold = null;
    resizeHold = null;
    if (pinned) {
      scrollPinned(index, 0, focus);
    } else {
      chooseTab(index, 0, focus);
      window.scrollTo({
        top: scrollY + panels[index].getBoundingClientRect().top - flowTopOffset(),
        behavior: reduced.matches ? 'instant' : 'smooth'
      });
    }
    scheduleScroll();
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectTopic(index));
    tab.addEventListener('keydown', event => {
      const next = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? (index + 1) % 3
        : event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? (index + 2) % 3
          : event.key === 'Home' ? 0 : event.key === 'End' ? 2 : null;
      if (next === null) return;
      event.preventDefault();
      selectTopic(next, true);
    });
  });
  function updateScroll() {
    pending = false;
    if (pinned) {
      if (manual) {
        if (Math.abs(scrollY - manual.target) > 3) { chooseTab(manual.index, manual.offset || 0); return; }
        manual = null;
      }
      const held = editingHold || resizeHold;
      if (held && Math.abs(scrollY - held.y) <= 1 && inTrack()) {
        chooseTab(held.index, held.offset);
        return;
      }
      if (held) { editingHold = null; resizeHold = null; }
      const progress = clamp(navTop - track.getBoundingClientRect().top, 0, travel);
      let index = 0;
      starts.forEach((start, i) => { if (progress + 1 >= start) index = i; });
      const local = progress - starts[index];
      const incoming = index === 0 ? 1 : ease(local / fadeDistance);
      const outgoing = index === panels.length - 1 ? 1 : ease((lengths[index] - local) / fadeDistance);
      chooseTab(index, clamp(local - fadeDistance, 0, overflows[index]), false,
        Math.min(incoming, outgoing), (1 - incoming) * 10 - (1 - outgoing) * 10);
      return;
    }
    const rects = panels.map(panel => panel.getBoundingClientRect());
    const topicHeight = compact ? tablist.getBoundingClientRect().height + 12 : 0;
    const line = navTop + topicHeight + Math.max(32, (innerHeight - navTop - topicHeight) * .3);
    let index = 0;
    rects.forEach((rect, i) => { if (rect.top <= line) index = i; });
    if (editingHold && Math.abs(scrollY - editingHold.y) <= 1) index = editingHold.index;
    else editingHold = null;
    chooseTab(index);
  }
  function scheduleScroll() {
    if (!pending) { pending = true; requestAnimationFrame(updateScroll); }
  }
  function resizeScroll() {
    if (!layoutPending) requestAnimationFrame(() => { layoutPending = false; layout(); updateScroll(); });
    layoutPending = true;
  }
  function cancelManual() { manual = null; editingHold = null; resizeHold = null; scheduleScroll(); }
  function holdEditing(event) {
    if (!event.target.matches('input,textarea,select,[contenteditable="true"]')) return;
    const index = panels.findIndex(panel => panel.contains(event.target));
    if (index >= 0) editingHold = { index, offset, y: scrollY };
    scheduleScroll();
  }
  function revealFocused(event) {
    if (pinned && event.target.matches('button,a,input,textarea,select,[tabindex],[contenteditable="true"]')) {
      const index = panels.findIndex(panel => panel.contains(event.target));
      if (index >= 0) {
        const viewport = root.querySelector('.nwfa143-panels');
        viewport.scrollTop = 0;
        const box = viewport.getBoundingClientRect(), target = event.target.getBoundingClientRect();
        const delta = target.bottom > box.bottom - 12 ? target.bottom - box.bottom + 12
          : target.top < box.top + 12 ? target.top - box.top - 12 : 0;
        const nextOffset = clamp(offset + delta, 0, overflows[index]);
        if (Math.abs(nextOffset - offset) > 1) {
          resizeHold = null;
          scrollPinned(index, nextOffset);
        } else chooseTab(index, offset);
        resizeHold = { index, offset, y: scrollY };
      }
    }
    holdEditing(event);
  }
  addEventListener('scroll', scheduleScroll, { passive: true });
  addEventListener('wheel', cancelManual, { passive: true });
  addEventListener('touchmove', cancelManual, { passive: true });
  addEventListener('keydown', event => {
    if (event.defaultPrevented || event.target.matches('input,textarea,select,[contenteditable="true"]')) return;
    if (['PageUp','PageDown','Home','End','ArrowUp','ArrowDown',' '].includes(event.key)) cancelManual();
  });
  addEventListener('resize', resizeScroll);
  addEventListener('pageshow', resizeScroll);
  root.addEventListener('focusin', revealFocused);
  root.addEventListener('answer-preview-focus', event => {
    const target = event.target;
    const index = panels.findIndex(panel => panel.contains(target));
    if (index < 0) return;
    layout(false);
    resizeHold = null;
    if (pinned) {
      const top = target.getBoundingClientRect().top - panels[index].getBoundingClientRect().top;
      scrollPinned(index, clamp(top - 20, 0, overflows[index]));
    } else {
      const top = target.getBoundingClientRect().top;
      const clearance = flowTopOffset();
      if (top < clearance || top > innerHeight - 120) {
        window.scrollTo({ top: scrollY + top - clearance, behavior: 'instant' });
      }
    }
    scheduleScroll();
  });
  root.addEventListener('input', holdEditing);
  root.addEventListener('focusout', () => { editingHold = null; scheduleScroll(); });
  reduced.addEventListener('change', resizeScroll);
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(resizeScroll);
    panels.forEach(panel => observer.observe(panel));
  }
  document.fonts?.ready.then(resizeScroll);
  layout(false);
  chooseTab(0);
  updateScroll();

  devices.forEach(button => button.addEventListener('click', () => {
    const index = panels.findIndex(panel => panel.contains(button));
    const moved = frame.parentElement !== editorSlots[index];
    chooseDevice(index, button.dataset.nwfa143Device || button.dataset.editorLayout);
    if (moved) selectTopic(index);
  }));

  const messages = {
    en: {
      lang: 'en', label: 'English', subjectLabel: 'Subject',
      greeting: "Hi {name}, this is Drive, Daniel Rivera's assistant at DriveForma Motors.",
      signature: 'At your service,\nDaniel Rivera, DriveForma Motors',
      emailExtra: "If you would like more photos or another visit, let me know what would help. You can reply directly to this email.",
      followup: {
        subject: 'Following up on your visit',
        general: 'Just following up on your recent visit. Any questions come up while you were thinking it over?',
        vehicle: 'Just following up on the {vehicle}. Any questions come up while you were thinking it over?'
      },
      testdrive: {
        subject: 'Arrange a test drive',
        general: 'Would you like to arrange a test drive? Reply with a day and time that works for you.',
        vehicle: 'Would you like to arrange a test drive in the {vehicle}? Reply with a day and time that works for you.'
      }
    },
    zht: {
      lang: 'zh-Hant', label: '繁體中文', subjectLabel: '主旨',
      greeting: '{name}您好，我是DriveForma Motors的Daniel Rivera的助理Drive。',
      signature: '謝謝您！\nDaniel Rivera, DriveForma Motors',
      emailExtra: '如果您需要更多照片或想再次到訪，請告訴我有甚麼可以幫忙。您可以直接回覆這封電郵。',
      followup: {
        subject: '跟進您的到訪',
        general: '想跟進一下您最近的購車考慮。您還有任何問題嗎？歡迎回覆告訴我。',
        vehicle: '想跟進一下您對{vehicle}的考慮。您還有任何問題嗎？歡迎回覆告訴我。'
      },
      testdrive: {
        subject: '安排試駕',
        general: '您想安排試駕嗎？請回覆方便的日期和時間，我們可以一起確認安排。',
        vehicle: '您想安排試駕{vehicle}嗎？請回覆方便的日期和時間，我們可以一起確認安排。'
      }
    },
    zhs: {
      lang: 'zh-Hans', label: '简体中文', subjectLabel: '主题',
      greeting: '{name}您好，我是DriveForma Motors的Daniel Rivera的助理Drive。',
      signature: '谢谢您！\nDaniel Rivera, DriveForma Motors',
      emailExtra: '如果您需要更多照片或想再次到访，请告诉我有什么可以帮忙。您可以直接回复这封邮件。',
      followup: {
        subject: '跟进您的到访',
        general: '想跟进一下您最近的购车考虑。您还有任何问题吗？欢迎回复告诉我。',
        vehicle: '想跟进一下您对{vehicle}的考虑。您还有任何问题吗？欢迎回复告诉我。'
      },
      testdrive: {
        subject: '安排试驾',
        general: '您想安排试驾吗？请回复方便的日期和时间，我们可以一起确认安排。',
        vehicle: '您想安排试驾{vehicle}吗？请回复方便的日期和时间，我们可以一起确认安排。'
      }
    },
    ko: {
      lang: 'ko', label: '한국어', subjectLabel: '제목',
      greeting: '{name}님, 안녕하세요. DriveForma Motors의 Daniel Rivera 가상비서 Drive입니다.',
      signature: 'Daniel Rivera 드림\nDriveForma Motors',
      emailExtra: '추가 사진이나 재방문을 원하시면 필요한 내용을 알려 주세요. 이 이메일에 바로 답장하실 수 있습니다.',
      followup: {
        subject: '지난 상담 관련 안내',
        general: '지난번 상담 내용 관련해 연락드립니다. 검토하시면서 궁금한 점이 있으셨나요? 편하게 답장 주세요.',
        vehicle: '{vehicle} 검토와 관련해 연락드립니다. 궁금한 점이 있으셨나요? 편하게 답장 주세요.'
      },
      testdrive: {
        subject: '시승 일정 문의',
        general: '시승을 원하시나요? 가능한 날짜와 시간을 답장해 주시면 일정을 함께 확인하겠습니다.',
        vehicle: '{vehicle} 시승을 원하시나요? 가능한 날짜와 시간을 답장해 주시면 일정을 함께 확인하겠습니다.'
      }
    }
  };
  const form = root.querySelector('[data-nwfa143-message-form]');
  const language = root.querySelector('[data-nwfa143-message-language]');
  const body = root.querySelector('[data-nwfa143-message-body]');
  const languageLabel = root.querySelector('[data-nwfa143-preview-language]');
  const messagePanel = body.closest('[data-nwfa143-panel]');
  const say = (panel, text) => { panel.querySelector('[data-nwfa143-feedback]').textContent = text; };
  const generate = () => {
    const choices = new FormData(form);
    const sample = messages[language.value] || messages.en;
    const template = choices.get('template') === 'testdrive' ? sample.testdrive : sample.followup;
    const customer = choices.get('customer_id') === 'maya' ? 'Maya' : 'Alex';
    const vehicle = choices.get('stock') === 'gle450' ? '2026 Mercedes-Benz GLE 450 4MATIC' : '';
    const email = choices.get('channel') === 'email';
    const paragraphs = [
      sample.greeting.replace('{name}', customer),
      (vehicle ? template.vehicle : template.general).replace('{vehicle}', vehicle)
    ];
    if (email) paragraphs.push(sample.emailExtra);
    paragraphs.push(sample.signature);
    body.value = (email ? sample.subjectLabel + ': ' + template.subject + (vehicle ? ': ' + vehicle : '') + '\n\n' : '') + paragraphs.join('\n\n');
    body.lang = sample.lang;
    languageLabel.textContent = sample.label;
    say(messagePanel, sample.label + ' ' + (email ? 'email' : 'text') + ' sample ready for ' + customer + '. Edit the message before copying.');
  };
  form.addEventListener('submit', event => { event.preventDefault(); generate(); });
  root.querySelector('[data-nwfa143-generate]').addEventListener('click', generate);
  form.addEventListener('change', () => { say(messagePanel, 'Choose Generate preview to apply your selections. Your current wording is kept until then.'); });
  body.addEventListener('input', () => { say(messagePanel, 'Your wording. Copy uses the text you have edited.'); });

  root.querySelectorAll('[data-nwfa143-copy]').forEach(button => {
    button.addEventListener('click', async () => {
      const source = document.getElementById(button.dataset.nwfa143Copy);
      if (!source || !root.contains(source)) return;
      const panel = button.closest('[data-nwfa143-panel]');
      const text = source instanceof HTMLTextAreaElement ? source.value : source.textContent;
      try {
        await navigator.clipboard.writeText(text);
        say(panel, 'Copied.');
      } catch {
        if (source instanceof HTMLTextAreaElement) {
          source.focus({ preventScroll: true });
          source.select();
        } else {
          const range = document.createRange();
          range.selectNodeContents(source);
          const selection = window.getSelection();
          selection.removeAllRanges();
          selection.addRange(range);
        }
        let copied = false;
        try { copied = typeof document.execCommand === 'function' && document.execCommand('copy'); } catch {}
        say(panel, copied ? 'Copied.' : "Text selected. Use your device's Copy command.");
      }
    });
  });
  root.dataset.nwfa143Ready = 'true';
})();
