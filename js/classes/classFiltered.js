export default class Filtered {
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
}