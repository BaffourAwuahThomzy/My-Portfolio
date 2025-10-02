// ---------- NAV TOGGLE (mobile) ----------
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');

if (navToggle && navMenu) {
  // Toggle open/close
  navToggle.addEventListener('click', (e) => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    navMenu.classList.toggle('open');
    navToggle.classList.toggle('open');

    // If opening, move keyboard focus to first link for accessibility
    if (!expanded) {
      const firstLink = navMenu.querySelector('a');
      if (firstLink) firstLink.focus();
    } else {
      navToggle.focus();
    }
  });

  // Close menu when a nav link is clicked (so the user gets to the section)
  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('open')) {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.classList.remove('open');
      }
    });
  });

  // Close when clicking outside of the menu
  document.addEventListener('click', (e) => {
    const target = e.target;
    const isClickInside = navMenu.contains(target) || navToggle.contains(target);
    if (!isClickInside && navMenu.classList.contains('open')) {
      navMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.classList.remove('open');
    }
  });

  // Close with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('open')) {
      navMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.classList.remove('open');
      navToggle.focus();
    }
  });
}

// ---------- SECTION ARROWS (previously provided) ----------
document.querySelectorAll('.arrow-down, .arrow-up').forEach(arrow => {
  arrow.addEventListener('click', () => {
    const currentSection = arrow.closest('section');
    if (!currentSection) return;
    if (arrow.classList.contains('arrow-down')) {
      const nextSection = currentSection.nextElementSibling;
      if (nextSection) nextSection.scrollIntoView({ behavior: 'smooth' });
    } else if (arrow.classList.contains('arrow-up')) {
      // find previous section element, skipping non-section nodes
      let prev = currentSection.previousElementSibling;
      while (prev && prev.tagName.toLowerCase() !== 'section') {
        prev = prev.previousElementSibling;
      }
      if (prev) prev.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Animate project cards on scroll
const projectCards = document.querySelectorAll('.project-card');

const revealCards = () => {
  const triggerBottom = window.innerHeight * 0.85;

  projectCards.forEach(card => {
    const cardTop = card.getBoundingClientRect().top;

    if (cardTop < triggerBottom) {
      card.classList.add('show');
    }
  });
};

window.addEventListener('scroll', revealCards);

// Initial call
revealCards();

// Tilt effect on mouse move
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left; // mouse X inside card
    const y = e.clientY - rect.top;  // mouse Y inside card
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * 5; // tilt intensity
    const rotateY = ((x - centerX) / centerX) * -5;

    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = "rotateX(0) rotateY(0) scale(1)";
  });
});


// Highlight active nav link on scroll
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 60;
    if (pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href").includes(current)) {
      link.classList.add("active");
    }
  });
});

// Smooth scroll for nav links
document.querySelectorAll('nav ul li a').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);

    window.scrollTo({
      top: targetSection.offsetTop - 50,
      behavior: "smooth"
    });
  });
});
// Back to top smooth scroll
const backToTop = document.createElement("div");
backToTop.innerHTML = "⬆";
backToTop.classList.add("back-to-top");
document.body.appendChild(backToTop);

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTop.style.display = "flex";
  } else {
    backToTop.style.display = "none";
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const logo = document.querySelector('.logo svg');
window.addEventListener('load', () => {
  logo.style.opacity = '0';
  logo.style.transform = 'translateY(-20px)';
  setTimeout(() => {
    logo.style.transition = 'all 0.8s ease';
    logo.style.opacity = '1';
    logo.style.transform = 'translateY(0)';
  }, 500);
});

const navbar = document.querySelector('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 80) {
    navbar.classList.add('shrink');
  } else {
    navbar.classList.remove('shrink');
  }
});
const navbart = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 80) {
    navbart.classList.add('shrink');
  } else {
    navbart.classList.remove('shrink');
  }
});

