import { createApp } from './application/app.js';
import { createTodo } from './application/Todo.js';

const app = createApp();
app.displayProjectNames();
app.addProject('test');
app.displayProjectNames();
const newTodo = createTodo('testTitle', 'testDesc', 'testDueDate', 'testPrio');
app.getProject('Default').addTodo(newTodo);
console.log(app.getProject('Default').getTodo('testTitle'));
