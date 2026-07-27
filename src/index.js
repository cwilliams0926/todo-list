import './css/reset.css';
import './css/base.css';
import './css/layout.css';
import './css/components.css';
import { loadApp } from './application/storage.js';
import { initDomController } from './DOM/domController.js';

const app = loadApp();
initDomController(app);
