export default class ThemeSwitcher {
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




 