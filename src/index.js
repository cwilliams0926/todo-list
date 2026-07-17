import { createApp } from './application/app.js';

const app = createApp();
app.displayProjectNames();
app.addProject('test');
app.displayProjectNames();
