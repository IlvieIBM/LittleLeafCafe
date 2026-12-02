export default class CurrentYear {
   constructor() {
      this.year = document.querySelector('#year');
      if (!this.year) return;
      this.getFullYear();

   }
   getFullYear() {
      this.year.textContent = new Date().getFullYear();
   }
}