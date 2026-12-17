/* =========================================================
   PORTFOLIO WEBSITE - JAVASCRIPT
   Each block below does one job. Read the comments!
   ========================================================= */

/* ---------------------------------------------------------
   1) Mobile menu (hamburger button)
   --------------------------------------------------------- */
const navToggle = document.getElementById('navToggle');
const navMenu   = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('open');      // show/hide menu
  navToggle.classList.toggle('open');    // turn burger into X
  const isOpen = navMenu.classList.contains('open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

// Close the menu when a link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

/* ---------------------------------------------------------
   2) Add a background to the navbar after scrolling
   --------------------------------------------------------- */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

/* ---------------------------------------------------------
   3) Highlight the section you are currently viewing
   --------------------------------------------------------- */
const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-link');

const highlightLink = () => {
  const position = window.scrollY + 120; // a bit below the top

  sections.forEach(section => {
    const top    = section.offsetTop;
    const height = section.offsetHeight;
    const id     = section.getAttribute('id');
    const link   = document.querySelector(`.nav-link[href="#${id}"]`);

    if (link && position >= top && position < top + height) {
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    }
  });
};

window.addEventListener('scroll', highlightLink);
highlightLink();

/* ---------------------------------------------------------
   4) Animate elements when they scroll into view
   (fade-in effect for cards, projects, education...)
   --------------------------------------------------------- */
const revealTargets = document.querySelectorAll(
  '.card, .project, .about-grid, .edu-card, .interests, ' +
  '.learning-card, .contact-item, .contact-form, .skill-tags'
);
revealTargets.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      observer.unobserve(entry.target); // only animate once
    }
  });
}, { threshold: 0.15 });

revealTargets.forEach(el => observer.observe(el));

/* ---------------------------------------------------------
   5) Dark / light theme with "localStorage"
   (your choice is remembered after refreshing the page)
   --------------------------------------------------------- */
const themeToggle = document.getElementById('themeToggle');

const applyTheme = (dark) => {
  document.body.classList.toggle('dark', dark);
  themeToggle.textContent = dark ? '☀️' : '🌙';
};

// Read saved theme (if any)
const savedTheme = localStorage.getItem('theme');
applyTheme(savedTheme === 'dark');

themeToggle.addEventListener('click', () => {
  const isDark = !document.body.classList.contains('dark');
  applyTheme(isDark);
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

/* ---------------------------------------------------------
   6) Contact form validation
   (checks the fields BEFORE sending anything)
   --------------------------------------------------------- */
const form   = document.getElementById('contactForm');
const status = document.getElementById('formStatus');

const showError = (input, message) => {
  const group = input.closest('.form-group');
  const error = group.querySelector('.error');
  group.classList.toggle('invalid', Boolean(message));
  error.textContent = message;
};

const validateField = (input) => {
  const value = input.value.trim();

  if (value === '') {
    showError(input, 'This field is required');
    return false;
  }

  if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    showError(input, 'Please enter a valid email address');
    return false;
  }

  showError(input, '');   // no error
  return true;
};

// Validate each field while the user types
form.querySelectorAll('input, textarea').forEach(field => {
  field.addEventListener('blur', () => validateField(field));
  field.addEventListener('input', () => {
    if (field.closest('.form-group').classList.contains('invalid')) {
      validateField(field);
    }
  });
});

// When the form is submitted
form.addEventListener('submit', (event) => {
  event.preventDefault();                     // stop the page from reloading
  const fields = [...form.querySelectorAll('input, textarea')];
  const allValid = fields.map(validateField).every(Boolean);

  if (!allValid) {
    status.textContent = '⚠️ Please fix the errors above.';
    status.style.color = '#ef4444';
    return;
  }

  // Success message (no real server — a beginner demo)
  status.textContent = '✅ Thank you! Your message has been sent.';
  status.style.color = '#2563eb';
  form.reset();
});

/* ---------------------------------------------------------
   7) Put the current year in the footer
   --------------------------------------------------------- */
document.getElementById('year').textContent = new Date().getFullYear();
