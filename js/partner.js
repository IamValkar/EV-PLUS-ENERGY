    // ========== FAQs (acordeón) ==========
    const items = document.querySelectorAll('.faq-item');

    // helper: abrir/cerrar con estilo
    const setOpen = (a, open) => {
      if (!a) return;
      if (open) {
        a.setAttribute('aria-hidden', 'false');
        a.style.padding   = '1rem 1.25rem';
        a.style.opacity   = '1';
        a.style.maxHeight = (a.scrollHeight + 20) + 'px';
      } else {
        a.setAttribute('aria-hidden', 'true');
        a.style.maxHeight = '0px';
        a.style.opacity   = '0';
        a.style.padding   = '0 1.25rem';
      }
    };

    items.forEach(item => {
      const q = item.querySelector('.faq-q');
      const a = item.querySelector('.faq-a');
      if (!q || !a) return;

      // estado inicial
      q.setAttribute('type', 'button');
      q.setAttribute('aria-expanded', 'false');
      setOpen(a, false);

      q.addEventListener('click', () => {
        const abierto = a.getAttribute('aria-hidden') === 'false';

        // (opcional) cerrar otros para tener solo uno abierto
        document.querySelectorAll('.faq-item .faq-a[aria-hidden="false"]').forEach(other => {
          if (other !== a) {
            const otherQ = other.closest('.faq-item')?.querySelector('.faq-q');
            setOpen(other, false);
            otherQ?.classList.remove('open');
            otherQ?.setAttribute('aria-expanded', 'false');
          }
        });

        setOpen(a, !abierto);
        q.classList.toggle('open', !abierto);
        q.setAttribute('aria-expanded', String(!abierto));
      });
    });

    // Recalcular altura al redimensionar (para las abiertas)
    window.addEventListener('resize', () => {
      document.querySelectorAll('.faq-item .faq-a[aria-hidden="false"]').forEach(a => {
        a.style.maxHeight = (a.scrollHeight + 20) + 'px';
      });
    }, { passive: true });

    // ========== CTA pegajoso ==========
    const cta = document.getElementById('cta-sticky');
    if (cta) {
      const toggleCta = () => {
        if (window.scrollY > 300) cta.classList.add('show');
        else cta.classList.remove('show');
      };
      window.addEventListener('scroll', toggleCta, { passive: true });
      toggleCta();
    }
