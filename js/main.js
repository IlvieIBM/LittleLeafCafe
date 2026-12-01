document.documentElement.classList.add('js');

const hamburger = document.getElementById('hamburger');
const navItem = document.getElementById('siteNav');
const navLinks = document.querySelectorAll('a');
const filters = document.querySelectorAll('.filters');
const filter = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('.menuCard');

hamburger.hidden = false;
filters.hidden = false;

const themeButton = document.querySelector('.theme-toggle');
themeButton.hidden = false;

function applyTheme(theme) {
   document.documentElement.dataset.theme = theme;

   themeButton.setAttribute(
      'aria-pressed',
      String(theme === 'dark')
   );
}

const savedTheme = localStorage.getItem('theme');

const systemPrefersDark = window.matchMedia(
   '(prefers-color-scheme: dark)'
).matches;

const startingTheme = savedTheme ??
   (systemPrefersDark ? 'dark' : 'light');

applyTheme(startingTheme);

themeButton.addEventListener('click', () => {
   const currentTheme = document.documentElement.dataset.theme;

   const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

   applyTheme(newTheme);

   localStorage.setItem('theme', newTheme);
});

const form = document.querySelector('form');
form.noValidate = true;

const errorMessages = {
   email: 'Please enter a valid email address.'
};

const email = document.querySelector('#email');
const emailError = document.querySelector('#email-error');
const formStatus = document.querySelector('.form-status');

function validateField(field) {
   const isValid = field.validity.valid;

   emailError.textContent = isValid ? '' : errorMessages[field.id];

   field.setAttribute('aria-invalid', String(!isValid));

   return isValid;
}

form.addEventListener('submit', (event) => {
   event.preventDefault();

   if (!validateField(email)) {
      email.focus();
      return;
   }

   formStatus.textContent = 'Form submitted!';
});

var day = new Date().getDay();
const todayCell = document.querySelector(`th[data-day="${day}"]`);
const openRow = todayCell.closest('tr');
openRow?.classList.add('is-today');
const times = openRow?.querySelectorAll('time');

if (times && times.length === 2) {
   const openingTime = times[0].getAttribute('datetime');
   const closingTime = times[1].getAttribute('datetime');

   function toMinutes(time) {
      const [hours, minutes] = time.split(':').map(Number);
      return hours * 60 + minutes;
   }

   const openingMinutes = toMinutes(openingTime);
   const closingMinutes = toMinutes(closingTime);

   const now = new Date();
   const currentMinutes = now.getHours() * 60 + now.getMinutes();

   const status = document.querySelector('#open-status');

   if (currentMinutes >= openingMinutes &&
      currentMinutes < closingMinutes) {

      status.textContent = `Open now - closes at ${closingTime}`;
      status.classList.add('status--open');
      status.classList.remove('status--closed');

   } else if(currentMinutes < openingMinutes && 
      currentMinutes >= closingMinutes
   ) {

      status.textContent = `Closed now opens at ${openingTime} `;
      status.classList.add('status--closed');
      status.classList.remove('status--open');
   } else {
      console.log('error: time not found');
   }

   status.hidden = false;
}

const year = document.querySelector('#year');
year.textContent = new Date().getFullYear();

function getFullYear(year) {
   if (!year) return;
}

hamburger.addEventListener('click', () => {
   const isExpanded = hamburger.getAttribute("aria-expanded") === 'true';
   hamburger.setAttribute('aria-expanded', String(!isExpanded));
   navItem.classList.toggle('is-open', !isExpanded);
});

navLinks.forEach(link => {
   link.addEventListener('click', () => {
      navItem.classList.remove('is-open');
      hamburger.setAttribute('is-open', 'false');
   });
});

filter.forEach(button => {
   button.addEventListener('click', () => {

      const isFiltered = button.dataset.filter;


      filter.forEach(btn => {
         btn.setAttribute('aria-pressed', 'false');
      });

      button.setAttribute('aria-pressed', 'true');

      // Filter cards
      cards.forEach(card => {
         const filterCategory = card.querySelector('.category').dataset.category;

         if (isFiltered !== "all" && filterCategory !== isFiltered) {
            card.setAttribute('aria-hidden', 'true');
         } else {
            card.setAttribute('aria-hidden', 'false');
         }
      });
   });
});