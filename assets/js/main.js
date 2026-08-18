document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Header scroll state ---------- */
  const header = document.querySelector('.site-header');
  const onScroll = () => {
    if (!header) return;
    if (window.scrollY > 40) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll);
  onScroll();

  /* ---------- Mobile drawer ---------- */
  const toggle = document.querySelector('.mobile-toggle');
  const drawer = document.querySelector('.mobile-drawer');
  const overlay = document.querySelector('.drawer-overlay');

  const closeDrawer = () => {
    toggle?.classList.remove('open');
    drawer?.classList.remove('open');
    overlay?.classList.remove('open');
    document.body.style.overflow = '';
  };

  toggle?.addEventListener('click', () => {
    const isOpen = drawer?.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
    overlay?.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });
  overlay?.addEventListener('click', closeDrawer);
  drawer?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeDrawer));

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq-item').forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    question?.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      item.parentElement.querySelectorAll('.faq-item').forEach(other => {
        other.classList.remove('open');
        other.querySelector('.faq-answer').style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  /* ---------- Process step click-to-highlight (mobile-friendly interactivity) ---------- */
  document.querySelectorAll('.process-step').forEach(step => {
    step.addEventListener('click', () => {
      document.querySelectorAll('.process-step').forEach(s => s.classList.remove('active-step'));
      step.classList.add('active-step');
    });
  });

  /* ---------- Gallery filter tabs ---------- */
  const tabs = document.querySelectorAll('.filter-tab');
  const items = document.querySelectorAll('.gallery-item');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const filter = tab.dataset.filter;
      items.forEach(item => {
        const show = filter === 'all' || item.dataset.category === filter;
        item.classList.toggle('hidden-item', !show);
      });
    });
  });

  /* ---------- Project detail modal ---------- */
  const modalOverlay = document.querySelector('.modal-overlay');
  const modalImg = document.querySelector('.modal-box img');
  const modalTitle = document.querySelector('.modal-info h3');
  const modalMeta = document.querySelector('.modal-info .meta');
  const modalScope = document.querySelector('.modal-info p.scope');
  const modalEyebrow = document.querySelector('.modal-info .eyebrow');

  document.querySelectorAll('[data-modal-trigger]').forEach(card => {
    card.addEventListener('click', () => {
      if (!modalOverlay) return;
      modalImg.src = card.dataset.image;
      modalImg.alt = card.dataset.title;
      modalTitle.textContent = card.dataset.title;
      modalEyebrow.textContent = card.dataset.categoryLabel;
      modalMeta.innerHTML = `
        <div><strong>Wood Species:</strong>${card.dataset.wood}</div>
        <div><strong>Location:</strong>${card.dataset.location}</div>
        <div><strong>Completed:</strong>${card.dataset.year}</div>
      `;
      modalScope.textContent = card.dataset.scope;
      modalOverlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  document.querySelector('.modal-close')?.addEventListener('click', () => {
    modalOverlay.classList.remove('open');
    document.body.style.overflow = '';
  });
  modalOverlay?.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      modalOverlay.classList.remove('open');
      document.body.style.overflow = '';
    }
  });

  /* ---------- Toast helper ---------- */
  window.showToast = (title, message) => {
    let toast = document.querySelector('.toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
    toast.innerHTML = `<strong>${title}</strong><p>${message}</p>`;
    toast.classList.add('show');
    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(() => toast.classList.remove('show'), 4500);
  };

  /* ---------- Contact form validation ---------- */
  const form = document.querySelector('#inquiry-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;
      const fields = form.querySelectorAll('[data-required]');
      fields.forEach(field => {
        const wrapper = field.closest('.field');
        const value = field.value.trim();
        let ok = value.length > 0;
        if (field.type === 'email' && ok) {
          ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
        }
        wrapper.classList.toggle('invalid', !ok);
        if (!ok) valid = false;
      });

      if (valid) {
        form.reset();
        showToast('Inquiry Received', 'Thank you. A member of our design team will contact you within one business day.');
      } else {
        showToast('Missing Details', 'Please complete the highlighted fields before submitting.');
      }
    });

    form.querySelectorAll('[data-required]').forEach(field => {
      field.addEventListener('input', () => field.closest('.field').classList.remove('invalid'));
    });
  }

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));

});
