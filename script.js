// ============ PRELOADER ============
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  setTimeout(() => {
    preloader.classList.add('hide');
  }, 400);
});

// ============ STICKY NAV ============
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

// ============ MOBILE NAV ============
const navBurger = document.getElementById('navBurger');
const navMobile = document.getElementById('navMobile');
const navClose = document.getElementById('navClose');

navBurger.addEventListener('click', () => {
  navMobile.classList.toggle('open');
});

navClose.addEventListener('click', () => {
  navMobile.classList.remove('open');
});

navMobile.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navMobile.classList.remove('open');
  });
});

// ============ SCROLL REVEAL ============
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

revealEls.forEach(el => revealObserver.observe(el));

// ============ COUNT-UP STATS ============
function animateCount(el) {
  const target = parseFloat(el.getAttribute('data-count'));
  const duration = 1600;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    const value = Math.floor(eased * target);
    el.textContent = value;
    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      el.textContent = target;
    }
  }
  requestAnimationFrame(tick);
}

const countEls = document.querySelectorAll('[data-count]');
const countObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCount(entry.target);
      countObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });

countEls.forEach(el => countObserver.observe(el));

// ============ INQUIRY FORM -> WHATSAPP ============
const inquiryForm = document.getElementById('inquiryForm');

inquiryForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('fname').value.trim();
  const phone = document.getElementById('fphone').value.trim();
  const interest = document.getElementById('finterest').value;
  const message = document.getElementById('fmessage').value.trim();

  let text = `Hello Navitas Realties, my name is ${name}.\n`;
  text += `Phone: ${phone}\n`;
  text += `Interest: ${interest}\n`;
  if (message) text += `Message: ${message}`;

  const encoded = encodeURIComponent(text);
  const whatsappURL = `https://wa.me/2348000000000?text=${encoded}`;

  window.open(whatsappURL, '_blank', 'noopener');
});
