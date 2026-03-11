// ── NAVBAR: Add scrolled shadow ──
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ── MOBILE HAMBURGER MENU ──
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close nav when a link is clicked
navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

// ── SCROLL FADE-IN ANIMATION ──
const observerOptions = { threshold: 0.12 };

const onIntersect = (entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
};

const scrollObserver = new IntersectionObserver(onIntersect, observerOptions);

document.querySelectorAll('.fade-up').forEach((el) => {
  scrollObserver.observe(el);
});

// ── ACTIVE NAV LINK ON SCROLL ──
const sections = document.querySelectorAll('section[id], div[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const activateNav = () => {
  let current = '';
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navAnchors.forEach((anchor) => {
    anchor.style.color = '';
    if (anchor.getAttribute('href') === `#${current}`) {
      anchor.style.color = 'var(--blue)';
    }
  });
};

window.addEventListener('scroll', activateNav);

// ── SMOOTH SCROLL FOR ALL ANCHOR LINKS ──
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ── BOOKING FORM SUBMIT HANDLER ──
const scheduleBtn = document.querySelector('.cta-form .btn-white');
if (scheduleBtn) {
  scheduleBtn.addEventListener('click', () => {
    const inputs = document.querySelectorAll('.cta-form input, .cta-form select');
    let allFilled = true;

    inputs.forEach((input) => {
      if (!input.value.trim()) {
        allFilled = false;
        input.style.borderColor = '#FF6B6B';
        setTimeout(() => { input.style.borderColor = ''; }, 2000);
      }
    });

    if (allFilled) {
      scheduleBtn.textContent = '✅ Pickup Scheduled!';
      scheduleBtn.style.background = 'var(--green)';
      scheduleBtn.style.color = 'white';
      inputs.forEach((input) => { input.value = ''; });
      setTimeout(() => {
        scheduleBtn.textContent = '📅 Schedule Pickup';
        scheduleBtn.style.background = '';
        scheduleBtn.style.color = '';
      }, 3000);
    }
  });
}