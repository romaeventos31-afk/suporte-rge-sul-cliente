/* ============================================
   RGE SUL — Interações
   ============================================ */

(function () {
  'use strict';

  /* ===== 1. Menu mobile ===== */
  const menuToggle = document.querySelector('.menu-toggle');
  const navList = document.querySelector('.nav__list');

  if (menuToggle && navList) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navList.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Fecha o menu ao clicar em um link (mobile)
    navList.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navList.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });

    // Fecha o menu ao clicar fora
    document.addEventListener('click', (e) => {
      if (
        navList.classList.contains('is-open') &&
        !navList.contains(e.target) &&
        !menuToggle.contains(e.target)
      ) {
        navList.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ===== 2. Ano no footer ===== */
  const anoEl = document.getElementById('ano');
  if (anoEl) anoEl.textContent = new Date().getFullYear();

  /* ===== 3. Animação de entrada (scroll reveal) ===== */
  const revealTargets = document.querySelectorAll(
    '.service-card, .sobre__text, .sobre__visual, .faq__item, .section-head'
  );

  revealTargets.forEach((el) => el.classList.add('reveal'));

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealTargets.forEach((el) => observer.observe(el));
  } else {
    // Fallback para navegadores antigos
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  }

  /* ===== 4. Header compacto ao rolar ===== */
  const header = document.querySelector('.header');
  let lastScroll = 0;

  if (header) {
    window.addEventListener(
      'scroll',
      () => {
        const current = window.scrollY;

        if (current > 10) {
          header.style.boxShadow = '0 8px 24px rgba(15, 23, 42, .12)';
        } else {
          header.style.boxShadow = '0 2px 6px rgba(15, 23, 42, .08)';
        }

        lastScroll = current;
      },
      { passive: true }
    );
  }

  /* ===== 5. Feedback visual no clique dos CTAs ===== */
  document.querySelectorAll('a[href*="wa.me"]').forEach((link) => {
    link.addEventListener('click', function () {
      this.style.transform = 'scale(0.96)';
      setTimeout(() => {
        this.style.transform = '';
      }, 150);
    });
  });

  /* ===== 6. Log de carregamento (útil em debug) ===== */
  console.log(
    '%c⚡ RGE Sul — site carregado com sucesso',
    'color:#0A3D91;font-weight:bold;font-size:14px'
  );
})();
