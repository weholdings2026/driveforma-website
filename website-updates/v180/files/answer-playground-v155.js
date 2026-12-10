(() => {
  'use strict';
  const root = document.querySelector('[data-nwfa143]');
  if (!root || root.dataset.answerPlaygroundV155Ready === 'true') return;
  const galleries = [...root.querySelectorAll('[data-answer-gallery]')];
  const captionFields = [...root.querySelectorAll('[data-answer-caption]')];
  const languageFields = [...root.querySelectorAll('[data-answer-caption-language]')];
  if (!galleries.length || !captionFields.length) return;

  const photos = [...galleries[0].querySelectorAll('[data-answer-preview]')].map(button => {
    const image = button.querySelector('img');
    return { index: Number(button.dataset.answerPreview), src: image?.getAttribute('src'), alt: image?.alt || 'Vehicle photo' };
  }).filter(photo => Number.isInteger(photo.index) && photo.src);
  if (!photos.length) return;
  const photoByIndex = new Map(photos.map(photo => [photo.index, photo]));
  const initialCaption = captionFields[0].value;
  const languages = {
    en: {
      label: 'English',
      captions: [
        '2026 Mercedes-Benz GLE 450 4MATIC\n\nLocal B.C. vehicle with one reported owner, 8,420 km and service records. No accident or damage reported in the available vehicle history.\n\nMessage me to arrange a visit.',
        'Meet the 2026 Mercedes-Benz GLE 450 4MATIC.\n\nA local B.C. vehicle with 8,420 km, one reported owner and service records. No accident or damage reported in the available vehicle history.\n\nWant a closer look? Message me to arrange a visit.'
      ]
    },
    'zh-Hant': {
      label: '繁體中文',
      captions: [
        '2026 Mercedes-Benz GLE 450 4MATIC\n\n卑詩省本地車輛，據報一位車主，里程 8,420 公里，附保養紀錄。可查閱的車輛歷史中未有事故或損壞報告。\n\n歡迎傳訊息安排到訪賞車。',
        '認識這部 2026 Mercedes-Benz GLE 450 4MATIC。\n\n卑詩省本地車輛，里程 8,420 公里，據報一位車主，並附保養紀錄。可查閱的車輛歷史中未有事故或損壞報告。\n\n想近距離了解？歡迎傳訊息安排到訪賞車。'
      ]
    },
    'zh-Hans': {
      label: '简体中文',
      captions: [
        '2026 Mercedes-Benz GLE 450 4MATIC\n\n卑诗省本地车辆，据报一位车主，里程 8,420 公里，附保养记录。可查看的车辆历史中未有事故或损坏报告。\n\n欢迎发消息安排到访看车。',
        '认识这辆 2026 Mercedes-Benz GLE 450 4MATIC。\n\n卑诗省本地车辆，里程 8,420 公里，据报一位车主，并附保养记录。可查看的车辆历史中未有事故或损坏报告。\n\n想近距离了解？欢迎发消息安排到访看车。'
      ]
    },
    ko: {
      label: '한국어',
      captions: [
        '2026 Mercedes-Benz GLE 450 4MATIC\n\nB.C. 지역 차량으로 보고된 소유자는 1명이며, 주행 거리는 8,420 km입니다. 정비 기록을 제공합니다. 확인 가능한 차량 이력에 보고된 사고 또는 손상 내역이 없습니다.\n\n방문을 원하시면 메시지로 문의해 주세요.',
        '2026 Mercedes-Benz GLE 450 4MATIC을 만나보세요.\n\n주행 거리 8,420 km의 B.C. 지역 차량입니다. 보고된 소유자는 1명이며 정비 기록을 제공합니다. 확인 가능한 차량 이력에 보고된 사고 또는 손상 내역이 없습니다.\n\n직접 보고 싶으신가요? 메시지로 방문을 예약해 주세요.'
      ]
    }
  };
  const selected = new Set(photos.map(photo => photo.index));
  const rewrites = new Map(Object.keys(languages).map(key => [key, 0]));
  let featured = photos[0].index;
  let draft = initialCaption;
  let pendingLanguage = 'en';
  let draftLanguage = 'en';

  function announce(origin, text) {
    const panel = origin.closest('[data-nwfa143-panel]');
    const feedback = panel?.querySelector('[data-nwfa143-feedback]');
    if (feedback) feedback.textContent = text;
  }
  function imageFrom(image, photo) {
    if (!image || !photo) return;
    if (image.getAttribute('src') !== photo.src) image.setAttribute('src', photo.src);
    image.alt = photo.alt;
  }
  function prepareButton(panel) { return panel?.querySelector('[data-answer-prepare]'); }
  function focusPreviewTarget(target) {
    if (!target) return;
    target.dispatchEvent(new Event('answer-preview-focus', { bubbles: true }));
    target.focus({ preventScroll: true });
  }
  function renderPreviews() {
    const firstSelected = photos.find(photo => selected.has(photo.index));
    const mainPhoto = selected.has(featured) ? photoByIndex.get(featured) : firstSelected;
    root.querySelectorAll('[data-answer-listing-preview]').forEach(preview => {
      const panel = preview.closest('[data-nwfa143-panel]');
      if (!selected.size) {
        preview.hidden = true;
        prepareButton(panel)?.setAttribute('aria-expanded', 'false');
      }
      imageFrom(preview.querySelector('[data-answer-listing-main]'), mainPhoto);
      preview.querySelectorAll('[data-answer-listing-photo]').forEach(image => {
        image.hidden = !selected.has(Number(image.dataset.answerListingPhoto));
      });
      const caption = preview.querySelector('[data-answer-listing-caption]');
      if (caption) { caption.textContent = draft; caption.lang = draftLanguage; }
    });
  }
  function renderGallery() {
    galleries.forEach(gallery => {
      gallery.dataset.selectedCount = String(selected.size);
      imageFrom(gallery.querySelector('[data-answer-hero]'), photoByIndex.get(featured));
      gallery.querySelectorAll('[data-answer-preview]').forEach(button => {
        button.setAttribute('aria-pressed', String(Number(button.dataset.answerPreview) === featured));
      });
      gallery.querySelectorAll('[data-answer-photo]').forEach(input => {
        input.checked = selected.has(Number(input.dataset.answerPhoto));
      });
    });
    root.querySelectorAll('[data-answer-photo-count]').forEach(count => {
      count.textContent = selected.size + ' selected';
    });
    renderPreviews();
  }
  function renderCaption(activeEditor = null) {
    captionFields.forEach(field => {
      if (field !== activeEditor && field.value !== draft) field.value = draft;
      field.lang = draftLanguage;
    });
    languageFields.forEach(field => { field.value = pendingLanguage; });
    root.querySelectorAll('[data-answer-caption-label]').forEach(label => {
      label.textContent = 'Caption ' + languages[draftLanguage].label;
    });
    renderPreviews();
  }

  galleries.forEach(gallery => {
    gallery.querySelectorAll('[data-answer-preview]').forEach(button => {
      button.addEventListener('click', () => {
        const index = Number(button.dataset.answerPreview);
        if (!photoByIndex.has(index)) return;
        featured = index;
        renderGallery();
        announce(button, 'Featured photo updated. Your photo selection is kept.');
      });
    });
    gallery.querySelectorAll('[data-answer-photo]').forEach(input => {
      input.addEventListener('change', () => {
        const index = Number(input.dataset.answerPhoto);
        if (!photoByIndex.has(index)) return;
        if (input.checked) selected.add(index);
        else selected.delete(index);
        renderGallery();
        announce(input, selected.size ? selected.size + (selected.size === 1 ? ' photo selected.' : ' photos selected.')
          : 'No photos selected. Choose at least one photo to preview your listing.');
      });
    });
  });
  captionFields.forEach(field => {
    field.addEventListener('input', () => {
      draft = field.value;
      renderCaption(field);
      announce(field, 'Your caption is saved in this example. Copy uses your edited wording.');
    });
  });
  languageFields.forEach(field => {
    field.addEventListener('change', () => {
      pendingLanguage = languages[field.value] ? field.value : 'en';
      renderCaption();
      announce(field, 'Choose Rewrite caption to use ' + languages[pendingLanguage].label + '. Your current wording is kept until then.');
    });
  });
  root.querySelectorAll('[data-answer-regenerate]').forEach(button => {
    button.addEventListener('click', () => {
      const version = rewrites.get(pendingLanguage);
      draft = languages[pendingLanguage].captions[version % languages[pendingLanguage].captions.length];
      rewrites.set(pendingLanguage, version + 1);
      draftLanguage = pendingLanguage;
      renderCaption();
      announce(button, languages[draftLanguage].label + ' sample caption ready. You can edit it before copying.');
    });
  });
  root.querySelectorAll('[data-answer-reset]').forEach(button => {
    button.addEventListener('click', () => {
      selected.clear();
      photos.forEach(photo => selected.add(photo.index));
      featured = photos[0].index;
      draft = initialCaption;
      pendingLanguage = 'en';
      draftLanguage = 'en';
      rewrites.forEach((value, key) => rewrites.set(key, 0));
      root.querySelectorAll('[data-answer-listing-preview]').forEach(preview => { preview.hidden = true; });
      root.querySelectorAll('[data-answer-prepare]').forEach(prepare => { prepare.setAttribute('aria-expanded', 'false'); });
      renderGallery();
      renderCaption();
      announce(button, 'Example reset. All ' + photos.length + ' photos are selected.');
    });
  });
  root.querySelectorAll('[data-answer-prepare]').forEach(button => {
    button.addEventListener('click', () => {
      if (!selected.size) { announce(button, 'Choose at least one photo to preview your listing.'); return; }
      const panel = button.closest('[data-nwfa143-panel]');
      const preview = panel?.querySelector('[data-answer-listing-preview]');
      if (!preview) return;
      renderPreviews();
      preview.hidden = false;
      button.setAttribute('aria-expanded', 'true');
      announce(button, 'Listing preview ready with ' + selected.size + (selected.size === 1 ? ' selected photo.' : ' selected photos.') + ' Nothing is posted.');
      focusPreviewTarget(preview.querySelector('[data-answer-listing-heading]'));
    });
  });
  root.querySelectorAll('[data-answer-close-preview]').forEach(button => {
    button.addEventListener('click', () => {
      const preview = button.closest('[data-answer-listing-preview]');
      const panel = button.closest('[data-nwfa143-panel]');
      if (!preview) return;
      preview.hidden = true;
      const prepare = prepareButton(panel);
      prepare?.setAttribute('aria-expanded', 'false');
      focusPreviewTarget(prepare);
    });
  });

  renderGallery();
  renderCaption();
  root.dataset.answerPlaygroundV155Ready = 'true';
})();
