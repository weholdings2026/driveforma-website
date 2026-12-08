(() => {
  'use strict';
  const panel = document.querySelector('[data-native-caption-showcase]');
  if (!panel) return;
  const language = panel.querySelector('#caption-language');
  const title = panel.querySelector('#native-ad-title');
  const caption = panel.querySelector('#native-ad-caption');
  const status = panel.querySelector('#caption-status');
  const help = panel.querySelector('.native-caption-help');
  const samples = {
    en: { lang: 'en', label: 'English', text: 'Audi Q7 55 TFSI\n\nThree rows of seating, a versatile cabin and quattro all-wheel drive.\n\nMessage us for details or to arrange a closer look.\n\nDriveForma Motors' },
    zht: { lang: 'zh-Hant', label: '繁體中文', text: 'Audi Q7 55 TFSI\n\n三排座椅、多變的座艙空間，搭配 quattro 全輪驅動。\n\n歡迎聯絡我們了解詳情或預約賞車。\n\nDriveForma Motors' },
    zhs: { lang: 'zh-Hans', label: '简体中文', text: 'Audi Q7 55 TFSI\n\n三排座椅、灵活的座舱空间，搭配 quattro 全轮驱动。\n\n欢迎联系我们了解详情或预约看车。\n\nDriveForma Motors' },
    kr: { lang: 'ko', label: '한국어', text: 'Audi Q7 55 TFSI\n\n3열 시트와 활용도 높은 실내 공간, quattro 사륜구동을 갖췄습니다.\n\n자세한 정보나 방문 예약은 문의해 주세요.\n\nDriveForma Motors' }
  };
  const say = message => { help.hidden = true; status.textContent = message; status.hidden = false; };
  language.addEventListener('change', () => {
    status.hidden = true;
    status.textContent = '';
    help.hidden = false;
    help.textContent = 'Choose Regenerate ad to prepare the ' + samples[language.value].label + ' sample.';
  });
  panel.querySelector('#native-regenerate-caption').addEventListener('click', () => {
    const sample = samples[language.value];
    caption.textContent = sample.text;
    caption.lang = sample.lang;
    panel.querySelector('#native-title-label').textContent = 'Title ' + sample.label;
    panel.querySelector('#native-caption-label').textContent = 'Caption ' + sample.label;
    help.textContent = 'Rewrites the caption in the chosen language only.';
    say(sample.label + ' sample caption prepared.');
  });
  panel.querySelectorAll('[data-native-copy]').forEach(button => {
    button.addEventListener('click', async () => {
      const isTitle = button.dataset.nativeCopy === 'title';
      const source = isTitle ? title : caption;
      const selectText = () => {
        const selection = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(source);
        selection.removeAllRanges();
        selection.addRange(range);
        return selection;
      };
      try {
        await navigator.clipboard.writeText(source.textContent.trim());
        say(isTitle ? 'Title copied.' : 'Caption copied.');
      } catch {
        const selection = selectText();
        let copied = false;
        try { copied = typeof document.execCommand === 'function' && document.execCommand('copy'); } catch {}
        if (copied) {
          selection.removeAllRanges();
          say(isTitle ? 'Title copied.' : 'Caption copied.');
        } else {
          status.hidden = true;
          status.textContent = '';
          help.hidden = false;
          help.textContent = 'Text selected. Use your device’s Copy command.';
        }
      }
    });
  });
  panel.dataset.captionReady = 'true';
})();
