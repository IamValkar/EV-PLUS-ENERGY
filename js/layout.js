document.addEventListener('DOMContentLoaded', () => {
  const btn  = document.querySelector('.menu-toggle');
  const menu = document.getElementById('nav-menu');

  if (btn && menu) {
    btn.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('nav-open', open);
    });
  }

  // Marca link activo por URL
  const current = (location.pathname.split('/').pop() || '01-index.html')
                    .split('#')[0].split('?')[0];
  document.querySelectorAll('.nav-menu a[href]').forEach((el) => {
    const href = (el.getAttribute('href') || '').split('#')[0].split('?')[0];
    if (href === current) el.classList.add('active');
  });
});
