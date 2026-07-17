import { createProject } from './Project.js';

export const createApp = () => {
  const allProjects = [];
  const defaultProject = createProject('Default');
  allProjects.push(defaultProject);

  const getProject = (name) => {
    return allProjects.find((project) => project.name === name);
  };

  const getAllProjects = () => [...allProjects];

  const addProject = (name) => {
    const newProject = createProject(name);
    allProjects.push(newProject);
  };

  const removeProject = (name) => {
    const index = allProjects.indexOf(getProject(name));
    if (index === -1) {
      console.log(`No project found named "${name}"`);
      return;
    }
    allProjects.splice(index, 1);
  };

  const displayProjectNames = () => {
    const projectNames = allProjects.map((project) => project.name);
    console.log(projectNames);
  };

  return {
    getProject,
    getAllProjects,
    addProject,
    removeProject,
    displayProjectNames,
  };
};
