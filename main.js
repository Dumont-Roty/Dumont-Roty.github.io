/* Filtre des projets par niveau (M2, M1, L3).
   - Un bouton de filtre sans projet est masqué automatiquement :
     le bouton M2 apparaîtra tout seul dès qu'un projet data-level="M2" existe.
   - Sans JavaScript, tous les projets restent visibles. */
(() => {
  const buttons = Array.from(document.querySelectorAll('.filter'));
  if (!buttons.length) return;

  const items = Array.from(document.querySelectorAll('article[data-level]'));
  const groups = Array.from(document.querySelectorAll('[data-group]'));
  const status = document.getElementById('filter-status');
  const content = document.querySelector('.content');

  const countFor = level =>
    level === 'all' ? items.length : items.filter(el => el.dataset.level === level).length;

  buttons.forEach(button => {
    const level = button.dataset.filter;
    const n = countFor(level);
    if (level !== 'all' && n === 0) {
      button.hidden = true;
      return;
    }
    const badge = button.querySelector('.count');
    if (badge) badge.textContent = '(' + n + ')';
  });

  const apply = (level, announce) => {
    items.forEach(el => {
      el.hidden = !(level === 'all' || el.dataset.level === level);
    });
    groups.forEach(group => {
      group.hidden = !group.querySelector('article[data-level]:not([hidden])');
    });
    buttons.forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.filter === level));
    });
    if (announce) {
      content.classList.add('is-filtered');
      const n = countFor(level);
      status.textContent = n + (n > 1 ? ' projets affichés' : ' projet affiché');
    }
  };

  buttons.forEach(button => {
    button.addEventListener('click', () => apply(button.dataset.filter, true));
  });

  // lien direct possible : index.html#m2 ouvre la page déjà filtrée sur M2
  const fromHash = location.hash.slice(1).toUpperCase();
  const valid = ['M2', 'M1', 'L3'].includes(fromHash) && countFor(fromHash) > 0;
  apply(valid ? fromHash : 'all', false);
})();
