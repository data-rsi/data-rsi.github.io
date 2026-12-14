'use strict';

// Section navigation and mobile menu.
const menu = document.querySelector('.hamburger');
const nav = document.getElementById('navigation');
const links = [...nav.querySelectorAll('a')];
const sections = links.map(link => document.querySelector(link.hash));
const mobile = window.matchMedia('(max-width:1000px)');
function setExpanded(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}
menu.addEventListener('click', () => setExpanded(menu.getAttribute('aria-expanded') !== 'true'));
mobile.addEventListener('change', () => setExpanded(false));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setExpanded(false);
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('.navbar')) setExpanded(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setExpanded(false);
    menu.focus();
  }
});
let current;
function markSection() {
  const line = document.querySelector('.masthead').offsetHeight + 66;
  const last = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const next = last ? links.length - 1 : sections.findLastIndex(s => s.getBoundingClientRect().top <= line);
  if (next === current) return;
  links[current]?.removeAttribute('aria-current');
  links[next]?.setAttribute('aria-current','location');
  current = next;
}
window.addEventListener('scroll', markSection, {passive:true});
window.addEventListener('resize', markSection);
window.addEventListener('load', markSection);
markSection();

// Native modal handles focus, return to the selected portrait, and Escape.
const profile = document.querySelector('#profile');
const email = document.querySelector('#profile-email');
document.querySelectorAll('.person').forEach(button => {
  button.addEventListener('click', () => {
    const {role,bio,email:address} = button.dataset;
    document.querySelector('#profile-image').src = button.querySelector('img').src;
    document.querySelector('#profile-name').textContent = button.querySelector('strong').textContent;
    document.querySelector('#profile-affiliation').textContent = button.querySelector('span').textContent;
    document.querySelector('#profile-role').textContent = role;
    document.querySelector('#profile-bio').textContent = bio;
    email.hidden = !address;
    if (address) {
      email.href = 'mailto:' + address + '?subject=Data-RSI%20at%20ICLR%202027';
      email.querySelector('span').textContent = address;
    }
    profile.showModal();
    profile.scrollTop = 0;
  });
});
profile.addEventListener('click', event => {
  if (event.target !== profile) return;
  const b = profile.getBoundingClientRect();
  if(event.clientX < b.left || event.clientX > b.right || event.clientY < b.top || event.clientY > b.bottom) profile.close();
});
