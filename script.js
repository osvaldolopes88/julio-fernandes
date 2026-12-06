(() => {
  // Deferred seamless looping hero video (keeps initial LCP fast on mobile)
  const heroVideo = document.querySelector('[data-hero-video]');
  if (heroVideo && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const startHeroVideo = () => {
      const src = heroVideo.getAttribute('data-src');
      if (!src || heroVideo.dataset.loaded) return;
      heroVideo.dataset.loaded = 'true';
      heroVideo.src = src;
      heroVideo.load();
      heroVideo.addEventListener(
        'playing',
        () => {
          heroVideo.classList.add('is-playing');
        },
        { once: true }
      );
      heroVideo.play().catch(() => {});
    };

    const scheduleVideo = () => {
      if ('requestIdleCallback' in window) {
        requestIdleCallback(startHeroVideo, { timeout: 1200 });
      } else {
        setTimeout(startHeroVideo, 250);
      }
    };

    if (document.readyState === 'complete') {
      scheduleVideo();
    } else {
      window.addEventListener('load', scheduleVideo, { once: true });
    }
  }

  // Mobile menu toggle
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const mobileNav = document.querySelector('[data-mobile-nav]');

  if (menuToggle && mobileNav) {
    const toggleMenu = (force) => {
      const isOpen = typeof force === 'boolean' ? force : !mobileNav.classList.contains('is-open');
      mobileNav.classList.toggle('is-open', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    };

    menuToggle.addEventListener('click', () => toggleMenu());
    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => toggleMenu(false));
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileNav.classList.contains('is-open')) {
        toggleMenu(false);
      }
    });
  }

  // FAQ accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    if (!trigger) return;

    trigger.addEventListener('click', () => {
      const willOpen = !item.classList.contains('is-open');
      faqItems.forEach((other) => {
        other.classList.remove('is-open');
        const otherBtn = other.querySelector('.faq-trigger');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Form submission handler (preview feedback)
  const forms = document.querySelectorAll('[data-booking-form]');
  forms.forEach((form) => {
    const feedback = form.querySelector('[data-form-feedback]');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const nameInput = form.querySelector('input[name="nome"]');
      const firstName = nameInput && nameInput.value.trim() ? nameInput.value.trim().split(' ')[0] : 'olá';
      const isShowsForm = form.getAttribute('data-booking-form') === 'shows';

      if (feedback) {
        feedback.innerHTML = isShowsForm
          ? `<strong>Solicitação recebida, ${firstName}!</strong> Nossa produção de shows analisará a data e os detalhes do evento e retornará em até 24 horas úteis.`
          : `<strong>Pré-agendamento enviado, ${firstName}!</strong> Você receberá a confirmação de horários e o link da consulta inicial gratuita de 15 minutos no seu e-mail.`;
        feedback.classList.add('is-visible');
      }

      form.reset();
    });
  });

  // Subtle reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }
})();
