import editIcon from '../assets/edit.svg';
import closeIcon from '../assets/close.svg';
import { format } from 'date-fns';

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
    projectCard.appendChild(projectName);

    if (project.name !== 'Default') {
      const projectButtons = document.createElement('div');
      projectButtons.classList.add('project-buttons');

      const editButton = document.createElement('button');
      editButton.innerHTML = editIcon;
      editButton.setAttribute('commandfor', 'edit-project-modal');
      editButton.setAttribute('command', 'show-modal');
      editButton.classList.add('project-card-button');
      editButton.classList.add('edit-button');

      const closeButton = document.createElement('button');
      closeButton.innerHTML = closeIcon;
      closeButton.classList.add('project-card-button');
      closeButton.classList.add('close-button');
      projectButtons.appendChild(editButton);
      projectButtons.appendChild(closeButton);
      projectCard.appendChild(projectButtons);
      projectDiv.appendChild(projectCard);
      return;
    }

    // If default
    projectCard.appendChild(projectName);
    projectDiv.appendChild(projectCard);
  });
};

const renderTodo = (project) => { };

const renderProject = (project) => {
  const projectHeader = document.querySelector('#project-header');
  projectHeader.textContent = project.name;

  const todoList = document.querySelector('#todo-list');
  todoList.replaceChildren();

  const allTodos = project.getTodos();
  if (allTodos.length === 0) {
    const emptyListDiv = document.createElement('div');
    emptyListDiv.classList.add('empty-state');

    const emptyListContent = document.createElement('p');
    emptyListContent.textContent = 'No todos yet. Add one to get started!';
    emptyListDiv.appendChild(emptyListContent);

    todoList.appendChild(emptyListDiv);

    return;
  }

  allTodos.forEach((todo) => {
    const todoCard = document.createElement('div');
    todoCard.classList.add('todo-card');

    const todoLeftContainer = document.createElement('div');
    todoLeftContainer.classList.add('todo-left-container');

    const todoRightContainer = document.createElement('div');
    todoRightContainer.classList.add('todo-right-container');

    const priority = document.createElement('div');
    switch (todo.priority) {
      case 'high':
        priority.classList.add('high-priority');
        break;
      case 'medium':
        priority.classList.add('medium-priority');
        break;
      default:
        priority.classList.add('low-priority');
    }
    priority.classList.add('priority-circle');

    const checkBox = document.createElement('input');
    checkBox.type = 'checkbox';
    checkBox.classList.add('check-box');

    const title = document.createElement('p');
    title.textContent = todo.title;
    title.classList.add('todo-title');

    const dueDate = document.createElement('p');
    dueDate.textContent = format(todo.dueDate, 'PP');
    dueDate.classList.add('todo-due-date');

    const editButton = document.createElement('button');
    editButton.innerHTML = editIcon;
    editButton.classList.add('edit-button');
    editButton.classList.add('project-card-button');
    editButton.setAttribute('command', 'show-modal');
    editButton.setAttribute('commandfor', 'edit-todo-modal');

    const closeButton = document.createElement('button');
    closeButton.innerHTML = closeIcon;
    closeButton.classList.add('close-button');
    closeButton.classList.add('project-card-button');

    todoLeftContainer.appendChild(priority);
    todoLeftContainer.appendChild(checkBox);
    todoLeftContainer.appendChild(title);
    todoRightContainer.appendChild(dueDate);
    todoRightContainer.appendChild(editButton);
    todoRightContainer.appendChild(closeButton);
    todoCard.appendChild(todoLeftContainer);
    todoCard.appendChild(todoRightContainer);

    todoList.appendChild(todoCard);
  });
};

const setupEventListeners = (app) => {
  const projectCards = document.querySelectorAll('.project-card');
  projectCards.forEach((card) => {
    card.addEventListener('click', () => {
      // TODO: render project for currently clicked project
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
