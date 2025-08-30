// Tabs for usecases
document.addEventListener('DOMContentLoaded', () => {
  const btns = document.querySelectorAll('.tab-btn');
  const panes = document.querySelectorAll('.tab-pane');
  const mobileBtn = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-tab');
      btns.forEach(b => b.classList.remove('active'));
      panes.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const pane = document.getElementById(id);
      if (pane) pane.classList.add('active');
    });
  });

  // Fixed CTA show after scroll
  const fcta = document.querySelector('.fixed-cta');
  if (fcta) {
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop;
      fcta.classList.toggle('show', y > 200);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Mobile menu toggle
  if (mobileBtn && mobileNav) {
    const close = () => mobileNav.classList.remove('is-open');
    mobileBtn.addEventListener('click', () => {
      mobileNav.classList.toggle('is-open');
    });
    mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close();
    });
  }
});
