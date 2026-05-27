/**
 * Homestream Plus - Main Interaction Controller
 */
document.addEventListener('DOMContentLoaded', () => {
  // Mobile Navigation Selectors
  const menuButton = document.getElementById('menuButton');
  const closeButton = document.getElementById('closeButton');
  const navMenu = document.getElementById('navMenu');

  // Toggle Mobile Menu Workspace
  if (menuButton && navMenu) {
    menuButton.addEventListener('click', () => {
      navMenu.classList.remove('translate-x-full');
      navMenu.classList.add('translate-x-0');
    });
  }

  if (closeButton && navMenu) {
    closeButton.addEventListener('click', () => {
      navMenu.classList.remove('translate-x-0');
      navMenu.classList.add('translate-x-full');
    });
  }

  // Close menu automatically on background viewport adjustment
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768 && navMenu) {
      navMenu.classList.remove('translate-x-0');
      navMenu.classList.add('translate-x-full');
    }
  });
});