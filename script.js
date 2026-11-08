/* ============================================================
   MARIETTA HUGHES — Book Marketing Strategist
   Main JavaScript (Vanilla JS — No Frameworks)
   ============================================================ */

/* ----- PRELOADER ----- */
window.addEventListener('load', () => {
  setTimeout(() => {
    const preloader = document.getElementById('preloader');
    if (preloader) preloader.classList.add('loaded');
  }, 500);
});

/* ----- MAIN DOM READY ----- */
document.addEventListener('DOMContentLoaded', () => {

  /* ==============================
     1. NAVIGATION
     ============================== */
  const header = document.getElementById('siteHeader');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  // Scroll effect — add .scrolled after 50px
  if (header) {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // run once on load
  }

  // Mobile menu toggle
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isActive = navMenu.classList.contains('active');
      navToggle.classList.toggle('active', !isActive);
      navMenu.classList.toggle('active', !isActive);
      document.body.classList.toggle('menu-open', !isActive);
    });

    // Close mobile menu when a nav link is clicked
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.classList.remove('menu-open');
      });
    });

    // Close mobile menu on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.classList.remove('menu-open');
      }
    });
  }

  /* ==============================
     2. SMOOTH SCROLL (anchor links)
     ============================== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerHeight = header ? header.offsetHeight : 0;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight - 20;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
      }
    });
  });

  /* ==============================
     3. ANIMATED STAT COUNTERS
     ============================== */
  const statNums = document.querySelectorAll('.stat-num[data-count]');

  if (statNums.length > 0) {
    const animateCounter = (el) => {
      const target = parseInt(el.getAttribute('data-count'), 10);
      if (isNaN(target)) return;

      // Preserve suffix (e.g. "+", "K+")
      const originalText = el.textContent.trim();
      const suffix = originalText.replace(/[\d,]/g, '');

      const duration = 2000;
      const startTime = performance.now();

      const step = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Ease-out cubic for natural deceleration
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(eased * target);

        el.textContent = current.toLocaleString() + suffix;

        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = target.toLocaleString() + suffix;
        }
      };

      requestAnimationFrame(step);
    };

    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    statNums.forEach(num => counterObserver.observe(num));
  }

  /* ==============================
     4. SCROLL REVEAL ANIMATIONS
     ============================== */
  const revealElements = document.querySelectorAll('.reveal');

  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  }

  /* ==============================
     5. FAQ ACCORDION
     ============================== */
  const faqItems = document.querySelectorAll('.faq-item');

  if (faqItems.length > 0) {
    faqItems.forEach(item => {
      const question = item.querySelector('.faq-question');
      if (!question) return;

      question.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');

        // Close all other items (accordion behaviour)
        faqItems.forEach(other => {
          if (other !== item) {
            other.classList.remove('open');
            const otherQ = other.querySelector('.faq-question');
            if (otherQ) otherQ.setAttribute('aria-expanded', 'false');
          }
        });

        // Toggle current item
        if (isOpen) {
          item.classList.remove('open');
          question.setAttribute('aria-expanded', 'false');
        } else {
          item.classList.add('open');
          question.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /* ==============================
     6. CONTACT FORM (Formspree)
     ============================== */
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    const submitBtn = document.getElementById('submitBtn');
    const formSuccess = document.getElementById('formSuccess');
    const formError = document.getElementById('formError');

    // Field references
    const fields = {
      fullName: {
        el: document.getElementById('fullName'),
        error: document.getElementById('fullNameError')
      },
      emailAddress: {
        el: document.getElementById('emailAddress'),
        error: document.getElementById('emailError')
      },
      bookTitle: {
        el: document.getElementById('bookTitle'),
        error: document.getElementById('bookTitleError')
      },
      bookGenre: {
        el: document.getElementById('bookGenre'),
        error: document.getElementById('bookGenreError')
      },
      serviceRequired: {
        el: document.getElementById('serviceRequired'),
        error: document.getElementById('serviceError')
      },
      projectDetails: {
        el: document.getElementById('projectDetails'),
        error: document.getElementById('detailsError')
      }
    };

    // Helpers
    const showError = (field, message) => {
      if (field.error) field.error.textContent = message;
      const group = field.el.closest('.form-group');
      if (group) group.classList.add('error');
    };

    const clearError = (field) => {
      if (field.error) field.error.textContent = '';
      const group = field.el.closest('.form-group');
      if (group) group.classList.remove('error');
    };

    const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    // Real-time error clearing on input
    Object.values(fields).forEach(field => {
      if (!field.el) return;
      const eventType = field.el.tagName === 'SELECT' ? 'change' : 'input';
      field.el.addEventListener(eventType, () => clearError(field));
    });

    // Validate all fields
    const validateForm = () => {
      let valid = true;

      if (!fields.fullName.el.value.trim()) {
        showError(fields.fullName, 'Please enter your full name.');
        valid = false;
      } else {
        clearError(fields.fullName);
      }

      const email = fields.emailAddress.el.value.trim();
      if (!email) {
        showError(fields.emailAddress, 'Please enter your email address.');
        valid = false;
      } else if (!isValidEmail(email)) {
        showError(fields.emailAddress, 'Please enter a valid email address.');
        valid = false;
      } else {
        clearError(fields.emailAddress);
      }

      if (!fields.bookTitle.el.value.trim()) {
        showError(fields.bookTitle, 'Please enter your book title.');
        valid = false;
      } else {
        clearError(fields.bookTitle);
      }

      if (!fields.bookGenre.el.value.trim()) {
        showError(fields.bookGenre, 'Please select your book genre.');
        valid = false;
      } else {
        clearError(fields.bookGenre);
      }

      if (!fields.serviceRequired.el.value) {
        showError(fields.serviceRequired, 'Please select a service.');
        valid = false;
      } else {
        clearError(fields.serviceRequired);
      }

      const details = fields.projectDetails.el.value.trim();
      if (!details) {
        showError(fields.projectDetails, 'Please describe your project briefly.');
        valid = false;
      } else if (details.length < 10) {
        showError(fields.projectDetails, 'Please provide a few more details.');
        valid = false;
      } else {
        clearError(fields.projectDetails);
      }

      return valid;
    };

    // Submit handler
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Hide previous messages
      if (formSuccess) formSuccess.style.display = 'none';
      if (formError) formError.style.display = 'none';

      // Honeypot spam check
      const gotcha = contactForm.querySelector('input[name="_gotcha"]');
      if (gotcha && gotcha.value) return;

      // Validate
      if (!validateForm()) {
        // Scroll to first error
        const firstError = contactForm.querySelector('.form-group.error');
        if (firstError) {
          firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        return;
      }

      // Loading state
      if (submitBtn) {
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
      }

      try {
        const formData = new FormData(contactForm);
        const response = await fetch(contactForm.action, {
          method: 'POST',
          body: formData,
          headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
          if (formSuccess) {
            formSuccess.style.display = 'block';
            formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
          contactForm.reset();
        } else {
          throw new Error('Submission failed');
        }
      } catch (err) {
        if (formError) {
          formError.style.display = 'block';
          formError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      } finally {
        if (submitBtn) {
          submitBtn.classList.remove('loading');
          submitBtn.disabled = false;
        }
      }
    });
  }

  /* ==============================
     7. BACK TO TOP BUTTON
     ============================== */
  const backToTop = document.getElementById('backToTop');

  if (backToTop) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    }, { passive: true });

    backToTop.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ==============================
     8. FOOTER YEAR
     ============================== */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

});