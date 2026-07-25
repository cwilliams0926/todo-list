import editIcon from '../assets/edit.svg';
import closeIcon from '../assets/close.svg';

export const initDomController = (app) => {
  const allProjects = app.getAllProjects();
  renderProjects(allProjects);
  renderProject(app.getDefaultProject());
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
    editButton.classList.add('project-card-button');
    editButton.classList.add('edit-button');

    const closeButton = document.createElement('button');
    closeButton.innerHTML = closeIcon;
    closeButton.classList.add('project-card-button');
    closeButton.classList.add('close-button');

    projectCard.appendChild(projectName);
    projectButtons.appendChild(editButton);
    projectButtons.appendChild(closeButton);
    projectCard.appendChild(projectButtons);
    projectDiv.appendChild(projectCard);
  });
};

const renderTodo = (project) => { };

const renderProject = (project) => {
  const projectHeader = document.querySelector('#project-header');
  projectHeader.textContent = project.name;
};

const setupEventListeners = (app) => {
  const projectCards = document.querySelectorAll('.project-card');
  projectCards.forEach((card) => {
    card.addEventListener('click', () => {
      // TODO: render project for currently clicked project
    });
  });

  const editButtons = document.querySelectorAll('.edit-button');
  editButtons.forEach((button) => {
    button.addEventListener('click', () => {
      // TODO: render modal to edit the name of a project
    });
  });

  const closeButtons = document.querySelectorAll('.close-button');
  closeButtons.forEach((button) => {
    button.addEventListener('click', () => {
      // TODO: delete the project and re-render project list
    });
  });

  const projectButton = document.querySelector('#project-button');
  projectButton.addEventListener('click', () => {
    // TODO: render modal for adding a project
  });

  const todoButton = document.querySelector('#todo-button');
  todoButton.addEventListener('click', () => {
    // TODO: render modal for adding a todo
  });
};
