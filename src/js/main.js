/* ============================================
   REVITALLE BEAUTY — Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMobileMenu();
  initScrollAnimations();
  initRippleEffect();
  initAnimatedCounter();
  initSliders();
  initSmoothScroll();
});

/* ----- HEADER SCROLL EFFECT ----- */
function initHeader() {
  const header = document.getElementById('header');

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, { passive: true });
}

/* ----- MOBILE MENU ----- */
function initMobileMenu() {
  const menuBtn = document.getElementById('menuBtn');
  const navClose = document.getElementById('navClose');
  const nav = document.getElementById('headerNav');
  const navLinks = nav.querySelectorAll('.header__nav-link');

  function openMenu() {
    nav.classList.add('open');
    menuBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    nav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  menuBtn.addEventListener('click', openMenu);
  navClose.addEventListener('click', closeMenu);

  navLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });

  nav.addEventListener('click', (e) => {
    if (e.target === nav) closeMenu();
  });
}

/* ----- SCROLL ANIMATIONS ----- */
function initScrollAnimations() {
  const elements = document.querySelectorAll('.fade-in-up');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -40px 0px'
  });

  elements.forEach(el => observer.observe(el));
}

/* ----- BUTTON RIPPLE EFFECT ----- */
function initRippleEffect() {
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      const ripple = document.createElement('span');
      ripple.className = 'ripple__effect';
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;

      this.appendChild(ripple);

      ripple.addEventListener('animationend', () => {
        ripple.remove();
      });
    });
  });
}

/* ----- ANIMATED COUNTER ----- */
function initAnimatedCounter() {
  const counterEl = document.querySelector('.hero__rating-text strong');
  if (!counterEl) return;

  const target = 300;
  let animated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        animateCounter(counterEl, target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  // Wrap the number in a span for animation
  counterEl.innerHTML = `<span class="hero__counter">0</span>`;
  
  const heroContent = document.querySelector('.hero__content');
  if (heroContent) {
    observer.observe(heroContent);
  }
}

function animateCounter(el, target) {
  const counterSpan = el.querySelector('.hero__counter');
  if (!counterSpan) return;

  const duration = 2000;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(eased * target);

    counterSpan.textContent = current;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      counterSpan.textContent = target;
    }
  }

  requestAnimationFrame(update);
}

/* ----- SLIDERS (Results & Testimonials) ----- */
function initSliders() {
  // Results slider
  const resultsSlider = document.getElementById('resultsSlider');
  if (resultsSlider) {
    const slides = resultsSlider.querySelectorAll('.results__slide');
    const dots = document.querySelectorAll('.results__dot');

    if (slides.length && dots.length) {
      dots.forEach(dot => {
        dot.addEventListener('click', () => {
          const index = parseInt(dot.dataset.index);
          showResultSlide(index, slides, dots);
        });
      });

      let currentResult = 0;
      setInterval(() => {
        currentResult = (currentResult + 1) % slides.length;
        showResultSlide(currentResult, slides, dots);
      }, 5000);
    }
  }

  // Testimonials carousel
  const track = document.getElementById('testimonialsTrack');
  if (track) {
    const cards = track.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.testimonials__dot');

    if (cards.length && dots.length) {
      dots.forEach(dot => {
        dot.addEventListener('click', () => {
          const index = parseInt(dot.dataset.index);
          showTestimonial(index, track, cards, dots);
        });
      });

      let currentTestimonial = 0;
      setInterval(() => {
        currentTestimonial = (currentTestimonial + 1) % cards.length;
        showTestimonial(currentTestimonial, track, cards, dots);
      }, 6000);
    }
  }
}

function showResultSlide(index, slides, dots) {
  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
  });
  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });
}

function showTestimonial(index, track, cards, dots) {
  const cardWidth = cards[0].offsetWidth + 24;
  track.style.transform = `translateX(-${index * cardWidth}px)`;

  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });
}

/* ----- SMOOTH SCROLL FOR NAV ----- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      const header = document.getElementById('header');
      const headerHeight = header.offsetHeight;
      const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    });
  });
}
