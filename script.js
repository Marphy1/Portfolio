document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId !== '#') {
      e.preventDefault();
      document.querySelector(targetId).scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links li');

function updateActiveNav() {
  const scrollPos = window.scrollY + document.querySelector('.navbar').offsetHeight + 10;

  sections.forEach((section, index) => {
    if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
      navLinks.forEach(link => link.classList.remove('active'));
      navLinks[index].classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateActiveNav);
window.addEventListener('DOMContentLoaded', updateActiveNav);

window.addEventListener('DOMContentLoaded', () => {
  const headings = document.querySelectorAll('.home-content h1, .home-content h2');
  headings.forEach((el, index) => {
    el.style.opacity = 0;
    el.style.transform = 'translateY(20px)';
    setTimeout(() => {
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      el.style.opacity = 1;
      el.style.transform = 'translateY(0)';
    }, index * 200); // stagger
  });
});

// words you want to cycle through
const words = ["Full Stack Developer", "Game Developer", "Web Designer"];

let wordIndex = 0;
const span = document.getElementById("changing-word");

function changeWord() {
  wordIndex = (wordIndex + 1) % words.length; // move to next word
  span.textContent = words[wordIndex];
};

// change every 2 seconds
setInterval(changeWord, 2000);

document.addEventListener('DOMContentLoaded', () => {
  new Swiper('.mySkillsSwiper', {
    slidesPerView: 3,      // how many icons show at once
    spaceBetween: 20,      // space between icons
    grabCursor: true,      // nice hand cursor on hover
    loop: true,            // optional, infinite loop
    autoplay: {
      delay: 2000, 
            disableOnInteraction: false,
    },
   breakpoints: {
      640: { slidesPerView: 4 },
      768: { slidesPerView: 5 },
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
  });
});


