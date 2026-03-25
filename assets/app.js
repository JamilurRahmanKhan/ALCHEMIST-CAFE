document.addEventListener('DOMContentLoaded', () => {
  const button = document.getElementById('mobileMenuButton');
  const menu = document.getElementById('mobileMenu');
  const shell = document.querySelector('.nav-shell');

  const closeMenu = () => {
    if (!button || !menu) return;
    menu.classList.add('hidden');
    button.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
    shell?.classList.remove('menu-active');
    const icon = button.querySelector('.material-symbols-outlined');
    if (icon) icon.textContent = 'menu';
  };

  const openMenu = () => {
    if (!button || !menu) return;
    menu.classList.remove('hidden');
    button.setAttribute('aria-expanded', 'true');
    document.body.classList.add('menu-open');
    shell?.classList.add('menu-active');
    const icon = button.querySelector('.material-symbols-outlined');
    if (icon) icon.textContent = 'close';
  };

  if (button && menu) {
    button.addEventListener('click', (event) => {
      event.preventDefault();
      menu.classList.contains('hidden') ? openMenu() : closeMenu();
    });

    menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', (event) => {
      if (!document.body.classList.contains('menu-open')) return;
      if (shell && !shell.contains(event.target)) closeMenu();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1280) closeMenu();
    });
  }

  document.querySelectorAll('[data-link]').forEach((el) => {
    const href = el.getAttribute('data-link');
    if (!href) return;

    if (!['A', 'BUTTON'].includes(el.tagName)) {
      if (!el.hasAttribute('role')) el.setAttribute('role', 'link');
      if (el.tabIndex < 0) el.tabIndex = 0;
    }

    const activate = (event) => {
      if (event) {
        event.preventDefault();
        event.stopPropagation();
      }
      window.location.href = href;
    };

    el.addEventListener('click', activate);
    el.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') activate(event);
    });
    el.style.cursor = 'pointer';
  });
});
