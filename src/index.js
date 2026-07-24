import './css/reset.css';
import './css/base.css';
import './css/layout.css';
import './css/components.css';
import { createApp } from './application/app.js';
import { initDomController } from './DOM/domController.js';

const app = createApp();
app.addProject('test');
initDomController(app);
