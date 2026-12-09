const video = document.querySelector('video');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
function updateVideo() {
  if (!video) return;
  if (reducedMotion.matches) {
    video.pause();
    return;
  }
  if (!video.hasAttribute('src')) video.src = video.dataset.src;
  video.play().catch(() => {});
}
updateVideo();
reducedMotion.addEventListener('change', updateVideo);

const menu = document.querySelector('.menu-button');
const header = menu.closest('header');
function closeMenu() {
  menu.setAttribute('aria-expanded', 'false');
}
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') !== 'true'));
});
header.querySelector('nav').addEventListener('click', closeMenu);
document.addEventListener('click', event => {
  if (!header.contains(event.target)) closeMenu();
});
header.addEventListener('focusout', event => {
  if (!header.contains(event.relatedTarget)) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menu.focus();
  }
});
matchMedia('(max-width: 700px)').addEventListener('change', closeMenu);

if (!reducedMotion.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('arrive');
        observer.unobserve(entry.target);
      }
    }
  });
  document.querySelectorAll('.section, .gallery-reviews, .trust-chapter, .process-chapter, .faq-chapter').forEach(section => observer.observe(section));
}

function openLinkedPrice() {
  const target = document.getElementById(location.hash.slice(1));
  if (target instanceof HTMLDetailsElement) target.open = true;
}
window.addEventListener('hashchange', openLinkedPrice);
document.querySelectorAll('.work').forEach(link => link.addEventListener('click', () => {
  document.getElementById(link.hash.slice(1)).open = true;
}));
openLinkedPrice();
