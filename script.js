// Hero animation on load
window.addEventListener('load', () => {
  const hero = document.querySelector('.hero-content');
  setTimeout(() => {
    hero.classList.add('visible');
  }, 200);
});

// Slide-up animation for sections when visible
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.2 });

// Apply observer to Agent section
document.querySelectorAll('.agent-content').forEach((el) => observer.observe(el));
// Pause video when not visible
const videos = document.querySelectorAll('video');

const videoObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.play();
    } else {
      entry.target.pause();
    }
  });
}, { threshold: 0.3 });

videos.forEach(video => videoObserver.observe(video));
// Scroll animation for feature cards
const featureObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.show-on-scroll').forEach((el) => featureObserver.observe(el));
// Scroll animation for Tab section
const tabObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.tab-content').forEach((el) => tabObserver.observe(el));
// Scroll animation for image cards (Edits Section)
const editObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.edit-card').forEach((el) => editObserver.observe(el));
// Scroll animation for Development Process section
const processObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.process-content').forEach((el) => processObserver.observe(el));
// Scroll popup animation for Development Process Section
const devObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.dev-process-container').forEach((el) => devObserver.observe(el));
// Scroll popup animation for tools section
const toolObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.tool-card').forEach((el) => toolObserver.observe(el));
// Scroll animation for Flexible Section
const flexObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.flexible-header, .flexible-card').forEach(el => flexObserver.observe(el));
// Scroll animations for Changelog and Try Argus sections
const changelogObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.changelog-container, .changelog-card, .try-argus').forEach((el) =>
  changelogObserver.observe(el)
);
// Dark / Light mode toggle
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light-mode');
  themeToggle.textContent = document.body.classList.contains('light-mode') ? '☀️' : '🌙';
});

// Language selector
const languageSelect = document.getElementById('language-select');
languageSelect.addEventListener('change', (e) => {
  const lang = e.target.value;
  console.log(`Language changed to: ${lang}`);
  // Optional: add localization handling here
});
