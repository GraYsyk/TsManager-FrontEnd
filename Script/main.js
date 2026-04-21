import * as tm from '../Script/Managers/taskManager.js';
import {initListeners} from '../Script/Managers/buttonManager.js'; 
import {toggleTheme, loadTheme} from '../Script/util/themes.js';

document.addEventListener('DOMContentLoaded', () => {
  loadTheme();
  toggleTheme();
  tm.renderTasks(null);
  initListeners();
});