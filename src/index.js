import './css/reset.css';
import './css/base.css';
import './css/layout.css';
import './css/components.css';
import { createApp } from './application/app.js';
import { createTodo } from './application/Todo.js';
import { initDomController } from './DOM/domController.js';

const app = createApp();
/* app.addProject('test');
const defaultProject = app.getDefaultProject();
const todo1 = createTodo('todo', 'desc', '2003-09-26', 'low');
const todo2 = createTodo('todo2', 'desc', '2001-09-11', 'high');
defaultProject.addTodo(todo1);
defaultProject.addTodo(todo2);
*/
initDomController(app);
