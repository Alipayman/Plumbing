const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links a');
const serviceDropdown = document.querySelector('.nav-dropdown');
const serviceDropdownToggle = document.querySelector('.dropdown-toggle');

function closeServiceDropdown(){
  if (!serviceDropdown || !serviceDropdownToggle) return;
  serviceDropdown.classList.remove('open');
  serviceDropdownToggle.classList.remove('active');
  serviceDropdownToggle.setAttribute('aria-expanded','false');
}

function closeMenu(){
  menuToggle.classList.remove('active');
  navLinks.classList.remove('open');
  menuToggle.setAttribute('aria-expanded','false');
  closeServiceDropdown();
}

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.classList.toggle('active', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  if (!isOpen) closeServiceDropdown();
});

if (serviceDropdownToggle) {
  serviceDropdownToggle.addEventListener('click', (event) => {
    event.stopPropagation();
    const isOpen = serviceDropdown.classList.toggle('open');
    serviceDropdownToggle.classList.toggle('active', isOpen);
    serviceDropdownToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

navItems.forEach(link => link.addEventListener('click', closeMenu));

document.addEventListener('click', (event) => {
  if (serviceDropdown && !serviceDropdown.contains(event.target)) closeServiceDropdown();
});

let lastScrollY = window.scrollY;
window.addEventListener('scroll', () => {
  const scrolledEnough = Math.abs(window.scrollY - lastScrollY) > 8;
  const servicesIsOpen = serviceDropdown && serviceDropdown.classList.contains('open');
  const isMobileMenu = window.matchMedia('(max-width: 768px)').matches;

  // On mobile, keep the menu open while the Services dropdown is open.
  // This lets users scroll through the service image cards without the menu closing.
  if (scrolledEnough && !(isMobileMenu && servicesIsOpen)) {
    closeMenu();
  }

  lastScrollY = window.scrollY;
}, { passive: true });

document.querySelectorAll('.accordion-btn').forEach(button => {
  button.addEventListener('click', () => {
    button.classList.toggle('active');
    button.nextElementSibling.classList.toggle('open');
  });
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('show');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

document.getElementById('year').textContent = new Date().getFullYear();
