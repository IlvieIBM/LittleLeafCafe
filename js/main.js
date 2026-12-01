document.documentElement.classList.add('js');

class ThemeSwitcher {
   constructor() {
      this.themeButton = document.querySelector('.theme-toggle');
      this.themeButton.hidden = false;
      this.savedTheme = localStorage.getItem('theme');
      this.systemPrefersDark = window.matchMedia(
         '(prefers-color-scheme: dark)'
      ).matches;
      this.startingTheme = this.savedTheme ??
         (this.systemPrefersDark ? 'dark' : 'light');
      this.applyTheme(this.startingTheme);
      this.themeButton.addEventListener('click', () => {
         this.toggleTheme();
      })
   }
   applyTheme(theme) {
      document.documentElement.dataset.theme = theme;

      this.themeButton.setAttribute(
         'aria-pressed',
         String(theme === 'dark')
      );
   }

   toggleTheme() {
      const currentTheme = document.documentElement.dataset.theme;

      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

      this.applyTheme(newTheme);

      localStorage.setItem('theme', newTheme);
   };
}

const themeSwitcher = new ThemeSwitcher();

class ValidateEmail {
   constructor() {
      this.form = document.querySelector('form');
      this.form.noValidate = true;
      this.errorMessages = {
         email: 'Please enter a valid email address.'
      };
      this.email = document.querySelector('#email');
      this.emailError = document.querySelector('#email-error');
      this.formStatus = document.querySelector('.form-status');
      this.form.addEventListener('submit', (event) => {
         event.preventDefault();
         if (!this.validateField(this.email)) {
            this.email.focus();
            return;
         }
         this.formStatus.textContent = 'Form submitted!';
      });

   }
   validateField(field) {
      this.isValid = field.validity.valid;

      this.emailError.textContent = this.isValid ? '' : this.errorMessages[field.id];

      field.setAttribute('aria-invalid', String(!this.isValid));

      return this.isValid;
   }
}

const emailValidator = new ValidateEmail();

class OpeningHours {
   constructor() {
      this.day = new Date().getDay();

      this.todayCell = document.querySelector(
         `th[data-day="${this.day}"]`
      );

      this.openRow = this.todayCell?.closest('tr');

      this.openRow?.classList.add('is-today');

      this.times = this.openRow?.querySelectorAll('time');

      this.checkOpeningStatus();
   }

   checkOpeningStatus() {

      if (this.times && this.times.length === 2) {

         const openingTime = this.times[0].getAttribute('datetime');
         const closingTime = this.times[1].getAttribute('datetime');

         const toMinutes = (time) => {
            const [hours, minutes] = time.split(':').map(Number);
            return hours * 60 + minutes;
         };

         const openingMinutes = toMinutes(openingTime);
         const closingMinutes = toMinutes(closingTime);

         const now = new Date();
         const currentMinutes = now.getHours() * 60 + now.getMinutes();

         const status = document.querySelector('#open-status');

         if (!status) return;

         if (currentMinutes >= openingMinutes &&
            currentMinutes < closingMinutes) {

            status.textContent = `Open now - closes at ${closingTime}`;

            status.classList.add('status--open');
            status.classList.remove('status--closed');

         } else if (currentMinutes < openingMinutes ||
            currentMinutes >= closingMinutes) {

            status.textContent = `Closed now - opens at ${openingTime}`;

            status.classList.add('status--closed');
            status.classList.remove('status--open');

         }

         status.hidden = false;

      } else {
         console.log('Opening hours not found');
      }
   }
}

const openingHours = new OpeningHours();

class CurrentYear {
   constructor() {
      this.year = document.querySelector('#year');
      if (!this.year) return;
      this.getFullYear();

   }
   getFullYear() {
      this.year.textContent = new Date().getFullYear();
   }
}
const currentYear = new CurrentYear();

class HamburgerMenu {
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

const hamburgerMenu = new HamburgerMenu();

class Filtered {
   constructor() {
      this.filters = document.querySelector('.filters');
      this.filter = document.querySelectorAll('.filter');
      this.cards = document.querySelectorAll('.menuCard');
      this.filters.hidden = false;
      this.filter.forEach(button => {
   button.addEventListener('click', () => {

      const isFiltered = button.dataset.filter;


      this.filter.forEach(btn => {
         btn.setAttribute('aria-pressed', 'false');
      });

      button.setAttribute('aria-pressed', 'true');

      // Filter cards
      this.cards.forEach(card => {
         const filterCategory = card.querySelector('.category').dataset.category;

         if (isFiltered !== "all" && filterCategory !== isFiltered) {
            card.setAttribute('aria-hidden', 'true');
         } else {
            card.setAttribute('aria-hidden', 'false');
         }
      });
   });
});
   }
} const filtered = new Filtered();