(() => {
  'use strict';

  const heading = document.getElementById('walkthrough-form-title');
  const header = document.querySelector('.site-navigation-v31');
  const priority = document.querySelector('#walkthrough-form select[name="priority"]');
  if (!heading || !header || !priority) return;

  const requestedPriority = new URLSearchParams(window.location.search).get('priority');
  if (!priority.value && requestedPriority &&
      Array.from(priority.options).some(option => option.value === requestedPriority)) {
    priority.value = requestedPriority;
  }

  const headingHash = '#' + heading.id;
  document.querySelectorAll('a[href="' + headingHash + '"]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.defaultPrevented || event.button !== 0 ||
          event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      if (window.location.hash !== headingHash) window.history.pushState(null, '', headingHash);
      heading.focus({ preventScroll: true });
      const top = window.scrollY + heading.getBoundingClientRect().top - header.offsetHeight - 16;
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top, behavior: reducedMotion ? 'instant' : 'smooth' });
    });
  });
})();
