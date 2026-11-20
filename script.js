// Toggle mobile menu navigation
let menuBtn = document.querySelector('#menu-btn');
let menuIcon = document.querySelector('#menu-btn i');
let navbar = document.querySelector('.navbar');

menuBtn.onclick = () => {
    menuIcon.classList.toggle('fa-xmark');
    navbar.classList.toggle('active');
};

// Scroll sections active link
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('.navbar a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if (top >= offset && top < offset + height) {
            navLinks.forEach(link => {
                link.classList.remove('active');
            });
            let activeLink = document.querySelector('.navbar a[href*="' + id + '"]');
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    });

    // Close mobile navbar on scroll
    menuIcon.classList.remove('fa-xmark');
    navbar.classList.remove('active');
};
// Typing animation for hero roles
const typingElement = document.querySelector('.typing-text');
const roles = [
    'Software Developer',
    'IT Specialist',
    'Full Stack Developer'
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    if (!typingElement) return;

    const currentRole = roles[roleIndex];

    if (isDeleting) {
        typingElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }

    let typingSpeed = isDeleting ? 60 : 110;

    if (!isDeleting && charIndex === currentRole.length) {
        typingSpeed = 1600; // Pause at full word
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typingSpeed = 350; // Brief pause before next role
    }

    setTimeout(typeEffect, typingSpeed);
}

typeEffect();