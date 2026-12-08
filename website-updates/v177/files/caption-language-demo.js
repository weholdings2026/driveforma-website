(() => {
  'use strict';
  const card = document.querySelector('#home-caption-copy');
  const choices = [...document.querySelectorAll('[data-caption-language]')];
  if (!card || !choices.length) return;

  const samples = {
    en: {
      heading: 'A familiar silhouette.',
      body: 'The 911 Carrera pairs its signature roofline and round headlights with a driver-focused cabin. Get in touch to see it up close.'
    },
    'zh-Hant': {
      heading: '熟悉的經典輪廓。',
      body: '911 Carrera 保留經典的車頂線條與圓形頭燈，搭配以駕駛為中心的座艙。歡迎聯絡我們預約賞車。'
    },
    'zh-Hans': {
      heading: '熟悉的经典轮廓。',
      body: '911 Carrera 保留经典的车顶线条与圆形大灯，搭配以驾驶者为中心的座舱。欢迎联系我们预约到店看车。'
    },
    ko: {
      heading: '친숙한 실루엣.',
      body: '911 Carrera 특유의 루프 라인과 원형 헤드라이트, 운전자 중심의 실내를 만나보세요. 차량을 직접 보시려면 문의해 주세요.'
    }
  };

  function select(language) {
    const sample = samples[language];
    if (!sample) return;
    card.lang = language;
    card.querySelector('[data-caption-heading]').textContent = sample.heading;
    card.querySelector('[data-caption-body]').textContent = sample.body;
    choices.forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.captionLanguage === language));
    });
  }

  choices.forEach(button => button.addEventListener('click', () => select(button.dataset.captionLanguage)));
  select('en');

  // Open the review state directly when sharing this specific interactive demo.
  if (new URLSearchParams(window.location.search).get('demo') === 'caption') {
    const revealCaption = () => {
      const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
      fontsReady.then(() => requestAnimationFrame(() => requestAnimationFrame(() => {
        document.querySelector('[data-story="2"]')?.click();
      })));
    };
    if (document.readyState === 'complete') revealCaption();
    else window.addEventListener('load', revealCaption, { once: true });
  }
})();
