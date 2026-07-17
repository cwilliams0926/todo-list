import { createProject } from './Project.js';

export const createApp = () => {
  const allProjects = [];
  const defaultProject = createProject('Default');
  allProjects.push(defaultProject);

  const getDefaultProject = () => defaultProject;

  const getProject = (id) => {
    return allProjects.find((project) => project.id === id);
  };

  const getAllProjects = () => [...allProjects];

  const addProject = (name) => {
    const newProject = createProject(name);
    allProjects.push(newProject);
  };

  const removeProject = (id) => {
    const index = allProjects.indexOf(getProject(id));
    if (index === -1) {
      console.log(`No project found with id ${id}`);
      return;
    }
    allProjects.splice(index, 1);
  };

  const displayProjectNames = () => {
    const projectNames = allProjects.map((project) => project.name);
    console.log(projectNames);
  };

  return {
    getDefaultProject,
    getProject,
    getAllProjects,
    addProject,
    removeProject,
    displayProjectNames,
  };
};
