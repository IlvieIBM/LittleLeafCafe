export default class ValidateEmail {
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