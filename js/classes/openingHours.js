export default class OpeningHours {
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