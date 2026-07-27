import { createTodo } from './Todo.js';
import { createApp } from './app.js';

const STORAGE_KEY = 'todoApp';

export const saveApp = (app) => {
  const plainProjects = app.getAllProjects().map((project) => ({
    id: project.id,
    name: project.name,
    todos: project.getTodos().map((todo) => ({
      id: todo.id,
      title: todo.title,
      description: todo.description,
      dueDate: todo.dueDate,
      priority: todo.priority,
      isComplete: todo.isComplete,
    })),
  }));
  localStorage.setItem(STORAGE_KEY, JSON.stringify(plainProjects));
};

export const loadApp = () => {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return createApp();

  const plainProjects = JSON.parse(raw);
  const app = createApp();

  plainProjects.forEach((plainProject) => {
    const project =
      plainProject.name === 'Default'
        ? app.getDefaultProject()
        : app.addProject(plainProject.name);

    plainProject.todos.forEach((plainTodo) => {
      const todo = createTodo(
        plainTodo.title,
        plainTodo.description,
        plainTodo.dueDate,
        plainTodo.priority
      );
      if (plainTodo.isComplete) todo.toggleComplete();
      project.addTodo(todo);
    });
  });
  return app;
};
