import { createTodo } from './Todo.js';
import { createProject } from './Project.js';

export const createApp = () => {
  const allProjects = [];
  const defaultProject = createProject('Default');
  allProjects.push(defaultProject);
};
