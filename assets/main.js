(() => {
  'use strict';
  const key = 'ae-language';
  const langButtons = document.querySelectorAll('[data-language]');
  function setLanguage(lang, remember = true) {
    lang = lang === 'fr' ? 'fr' : 'en';
    document.documentElement.lang = lang;
    document.documentElement.dataset.lang = lang;
    for (const el of document.querySelectorAll('[data-en][data-fr]')) {
      el.textContent = el.dataset[lang];
    }
    for (const button of langButtons) {
      button.setAttribute('aria-pressed', String(button.dataset.language === lang));
    }
    for (const button of document.querySelectorAll('[data-profile]')) {
      button.setAttribute('aria-label', lang === 'fr' ? 'Ouvrir ou fermer le menu des comptes' : 'Open or close account menu');
    }
    const privacy = location.pathname.endsWith('privacy.html');
    document.title = privacy
      ? (lang === 'fr' ? 'Politique de confidentialité' : 'Privacy policy') + ' — Always Expand Google Accounts'
      : 'Always Expand Google Accounts — ' + (lang === 'fr' ? 'Un clic. Tous tes comptes.' : 'One click. All your accounts.');
    if (remember) { try { localStorage.setItem(key, lang); } catch {} }
  }
  let saved;
  try { saved = localStorage.getItem(key); } catch {}
  setLanguage(saved || (navigator.language.toLowerCase().startsWith('fr') ? 'fr' : 'en'), false);
  langButtons.forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.language)));

  const demos = Array.from(document.querySelectorAll('.demo-panel'), panel => {
    const mode = panel.dataset.mode;
    const profile = panel.querySelector('[data-profile]');
    const menu = panel.querySelector('.demo-menu');
    const list = panel.querySelector('.other-accounts');
    const expand = panel.querySelector('[data-expand]');
    const countLabel = panel.querySelector('[data-count]');
    let count = 0;
    const step = () => { countLabel.textContent = String(++count); };
    function reset() {
      count = 0;
      countLabel.textContent = '0';
      menu.hidden = true;
      profile.setAttribute('aria-expanded', 'false');
      list.hidden = mode === 'before';
      if (expand) expand.setAttribute('aria-expanded', 'false');
    }
    profile.addEventListener('click', () => {
      step();
      const open = menu.hidden;
      menu.hidden = !open;
      profile.setAttribute('aria-expanded', String(open));
      list.hidden = mode === 'before';
      if (expand) expand.setAttribute('aria-expanded', 'false');
    });
    if (expand) expand.addEventListener('click', () => {
      step();
      list.hidden = !list.hidden;
      expand.setAttribute('aria-expanded', String(!list.hidden));
    });
    return { reset };
  });
  document.getElementById('reset')?.addEventListener('click', () => demos.forEach(d => d.reset()));
})();
