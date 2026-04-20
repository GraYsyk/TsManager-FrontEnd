import {toggleTheme, loadTheme} from '../Script/util/themes.js';

document.addEventListener('DOMContentLoaded', () => {
  loadTheme();
  toggleTheme();
});