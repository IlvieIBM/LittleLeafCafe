export default class HamburgerMenu {
   constructor() {
      this.hamburger = document.getElementById('hamburger');
      this.hamburger.hidden = false;
      this.navItem = document.getElementById('siteNav');
      this.navLinks = document.querySelectorAll('a');
      this.hamburger.addEventListener('click', () => {
         this.isExpanded = this.hamburger.getAttribute("aria-expanded") === 'true';
         this.hamburger.setAttribute('aria-expanded', String(!this.isExpanded));
         this.navItem.classList.toggle('is-open', !this.isExpanded);
      });
      this.navLinks.forEach(link => {
         link.addEventListener('click', () => {
            this.navItem.classList.remove('is-open');
            this.hamburger.setAttribute('is-open', 'false');
         });
      });
   }
}