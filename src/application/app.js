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
    if (!name.trim()) {
      console.log('Project name cannot be empty.');
      return;
    }

    const newProject = createProject(name);
    allProjects.push(newProject);
    return newProject;
  };

  const removeProject = (id) => {
    if (getProject(id) === getDefaultProject()) {
      console.log('You cannot remove the default project.');
      return;
    }

    const index = allProjects.findIndex((project) => project.id === id);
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
