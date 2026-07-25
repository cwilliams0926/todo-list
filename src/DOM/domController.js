import editIcon from '../assets/edit.svg';
import closeIcon from '../assets/close.svg';

export const initDomController = (app) => {
  const allProjects = app.getAllProjects();
  renderProjects(allProjects);
};

const renderProjects = (projects) => {
  const projectDiv = document.querySelector('#project-div');
  projectDiv.replaceChildren();
  projects.forEach((project) => {
    const projectCard = document.createElement('div');
    projectCard.classList.add('project-card');

    const projectName = document.createElement('p');
    projectName.textContent = project.name;

    const projectButtons = document.createElement('div');
    projectButtons.classList.add('project-buttons');

    const editButton = document.createElement('button');
    editButton.innerHTML = editIcon;
    editButton.classList.add('project-card-icon');

    const closeButton = document.createElement('button');
    closeButton.innerHTML = closeIcon;
    closeButton.classList.add('project-card-icon');

    projectCard.appendChild(projectName);
    projectButtons.appendChild(editButton);
    projectButtons.appendChild(closeButton);
    projectCard.appendChild(projectButtons);
    projectDiv.appendChild(projectCard);
  });
};

const renderTodo = (project) => { };

const renderProject = (project) => { };

const setupEventListeners = (app) => {
  const projectHeader = document.querySelector('#project-header');
  const projectCards = document.querySelectorAll('.project-card');
  projectCards.forEach((card) => {
    card.addEventListener('click', () => {
      // TODO: render project for currently clicked project
    });
  });
};
