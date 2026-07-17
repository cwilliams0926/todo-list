import { createTodo } from './Todo.js';
import { createProject } from './Project.js';

export const createApp = () => {
  const allProjects = [];
  const defaultProject = createProject('Default');
  allProjects.push(defaultProject);

  const getProject = (name) => {
    return allProjects.find((project) => project.name === name);
  };

  const addProject = (name) => {
    const newProject = createProject(name);
    allProjects.push(newProject);
  };

  const removeProject = (name) => {
    const index = allProjects.indexOf(getProject(name));
    allProjects.splice(index, 1);
  };
};
