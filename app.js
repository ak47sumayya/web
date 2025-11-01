// small interactions for student project

// footer year update
document.querySelectorAll('#year').forEach(el => el.textContent = new Date().getFullYear());

// contact form (no backend) - show a friendly message
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    alert('Thank you, ' + (name || 'friend') + '! Your message has been noted.');
    form.reset();
  });
}

// simple scroll reveal for sections
const obs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('reveal');
  });
}, {threshold: 0.15});
document.querySelectorAll('section, .about-section, .featured').forEach(s => obs.observe(s));
