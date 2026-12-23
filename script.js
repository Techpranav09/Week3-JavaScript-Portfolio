/* Week 3: Add JavaScript — theme switch, contact validation and back-to-top. */

// 1. Dark/light mode: click event toggles a class on the body.
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('portfolio-theme');

function setTheme(isDark) {
  document.body.classList.toggle('dark-theme', isDark);
  themeToggle.textContent = isDark ? '☀️ Light mode' : '🌙 Dark mode';
  themeToggle.setAttribute('aria-pressed', String(isDark));
  localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
}

setTheme(savedTheme === 'dark');
themeToggle.addEventListener('click', () => {
  setTheme(!document.body.classList.contains('dark-theme'));
});

// 2. Contact form: validate required fields and email format on submit.
const contactForm = document.getElementById('contactForm');
const emailInput = document.getElementById('email');
const formFeedback = document.getElementById('formFeedback');

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const message = document.getElementById('message').value.trim();
  formFeedback.className = 'form-feedback';

  if (!name || !emailInput.value.trim() || !message) {
    formFeedback.textContent = 'Please complete your name, email address and message.';
    formFeedback.classList.add('error');
    return;
  }
  if (!emailInput.checkValidity()) {
    formFeedback.textContent = 'Please enter a valid email address, for example name@example.com.';
    formFeedback.classList.add('error');
    emailInput.focus();
    return;
  }

  formFeedback.textContent = 'Your details look good! This demo validates the form locally; it does not send email.';
  formFeedback.classList.add('success');
});

// 3. Back-to-top: show the button after scrolling down, then smoothly return up.
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('visible', window.scrollY > 320);
});
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
