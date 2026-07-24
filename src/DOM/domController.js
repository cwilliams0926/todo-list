export const initDomController = (app) => {

};

const renderProjects = (projects) => {
  const projectDiv = document.querySelector('#project-div');
  projects.forEach((project) => {
    const projectCard = document.createElement("div");
    const projectName = document.createElement("p");
    projectName.textContent = project.name;
    const renameButton = document.createElement("button");
    renameButton.textContent = 
  });
};

const setupEventListeners = (app) => { };
