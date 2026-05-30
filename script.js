/* Nile Union Academy — script.js */

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. NAVBAR SCROLL ── */
  const navbar = document.getElementById('navbar');
  const onScroll = () => navbar && (window.scrollY > 60 ? navbar.classList.add('scrolled') : navbar.classList.remove('scrolled'));
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── 2. HAMBURGER / MOBILE NAV ── */
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  hamburger?.addEventListener('click', () => {
    const open = hamburger.classList.toggle('active');
    mobileNav?.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  mobileNav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    hamburger?.classList.remove('active');
    mobileNav.classList.remove('open');
    document.body.style.overflow = '';
  }));

  /* ── 3. ACTIVE NAV LINK ── */
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-item > a').forEach(a => {
    if (a.getAttribute('href') === page) a.closest('.nav-item')?.classList.add('active');
  });

  /* ── 4. SCROLL REVEAL ── */
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('animate'); revealObs.unobserve(e.target); } });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
  document.querySelectorAll('.fade-up,.fade-left,.fade-right,.fade-in,.scale-in').forEach(el => revealObs.observe(el));

  /* ── 5. COUNTER ANIMATION ── */
  const counterObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = parseInt(el.dataset.counter, 10);
      const duration = 2200;
      const start = performance.now();
      const update = t => {
        const prog = Math.min((t - start) / duration, 1);
        const eased = 1 - Math.pow(1 - prog, 3);
        el.textContent = Math.round(eased * target).toLocaleString();
        if (prog < 1) requestAnimationFrame(update);
      };
      requestAnimationFrame(update);
      counterObs.unobserve(el);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('[data-counter]').forEach(el => counterObs.observe(el));

  /* ── 6. VIDEO MODAL ── */
  const videoModal = document.getElementById('videoModal');
  const modalFrame = document.getElementById('videoModalFrame');
  const modalClose = document.getElementById('videoModalClose');
  const closeModal = () => {
    videoModal?.classList.remove('open');
    if (modalFrame) modalFrame.src = '';
    document.body.style.overflow = '';
  };
  document.querySelectorAll('[data-video]').forEach(el => {
    el.addEventListener('click', () => {
      const url = el.dataset.video;
      if (videoModal && modalFrame) {
        modalFrame.src = url + '?autoplay=1&rel=0&modestbranding=1';
        videoModal.classList.add('open');
        document.body.style.overflow = 'hidden';
      }
    });
  });
  modalClose?.addEventListener('click', closeModal);
  videoModal?.addEventListener('click', e => { if (e.target === videoModal) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  /* ── 7. TESTIMONIALS SLIDER ── */
  const track    = document.querySelector('.testi-track');
  const slides   = document.querySelectorAll('.testi-slide');
  const dots     = document.querySelectorAll('.testi-dot');
  const prevBtn  = document.getElementById('testiPrev');
  const nextBtn  = document.getElementById('testiNext');
  let cur = 0, autoInt;

  const goTo = n => {
    cur = ((n % slides.length) + slides.length) % slides.length;
    if (track) track.style.transform = `translateX(-${cur * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === cur));
  };
  const reset = () => { clearInterval(autoInt); autoInt = setInterval(() => goTo(cur + 1), 5500); };

  prevBtn?.addEventListener('click', () => { goTo(cur - 1); reset(); });
  nextBtn?.addEventListener('click', () => { goTo(cur + 1); reset(); });
  dots.forEach((d, i) => d.addEventListener('click', () => { goTo(i); reset(); }));
  if (slides.length) { goTo(0); reset(); }

  /* Touch swipe for testimonials */
  let tX = 0;
  track?.addEventListener('touchstart', e => { tX = e.changedTouches[0].clientX; }, { passive: true });
  track?.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - tX;
    if (Math.abs(dx) > 50) { goTo(dx < 0 ? cur + 1 : cur - 1); reset(); }
  }, { passive: true });

  /* ── 8. FAQ ACCORDION ── */
  document.querySelectorAll('.faq-q').forEach(q => {
    q.addEventListener('click', () => {
      const item = q.closest('.faq-item');
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });

  /* ── 9. SMOOTH ANCHOR SCROLL ── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const t = document.querySelector(a.getAttribute('href'));
      if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  });

  /* ── 10. FORM FEEDBACK ── */
  document.querySelectorAll('form[data-form]').forEach(f => {
    f.addEventListener('submit', e => {
      e.preventDefault();
      const btn = f.querySelector('[type=submit]');
      if (!btn) return;
      const orig = btn.textContent;
      btn.textContent = 'Sending…'; btn.disabled = true;
      setTimeout(() => {
        btn.textContent = '✓ Message Sent!';
        btn.style.background = '#22843a';
        setTimeout(() => { btn.textContent = orig; btn.disabled = false; btn.style.background = ''; f.reset(); }, 3500);
      }, 1600);
    });
  });

  /* ── 11. SCROLL PROGRESS BAR ── */
  const prog = document.getElementById('scrollProgress');
  if (prog) {
    window.addEventListener('scroll', () => {
      const total = document.body.scrollHeight - window.innerHeight;
      prog.style.width = (window.scrollY / total * 100) + '%';
    }, { passive: true });
  }

  /* ── 12. PARALLAX HERO ── */
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y < window.innerHeight) heroBg.style.transform = `translateY(${y * 0.25}px) scale(1.06)`;
    }, { passive: true });
  }

});
