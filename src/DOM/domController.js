import editIcon from '../assets/edit.svg';
import closeIcon from '../assets/close.svg';
import { format } from 'date-fns';
import { createTodo } from '../application/Todo.js';
import { saveApp } from '../application/storage.js';

let currentProjectId = null;

export const initDomController = (app) => {
  renderProject(app.getDefaultProject());
  renderProjects(app.getAllProjects());
  setupEventListeners(app);
};

const renderProjects = (projects) => {
  const projectDiv = document.querySelector('#project-div');
  projectDiv.replaceChildren();
  projects.forEach((project) => {
    const projectCard = document.createElement('div');
    projectCard.classList.add('project-card');
    projectCard.dataset.id = project.id;

    if (project.id === currentProjectId) {
      projectCard.classList.add('active-project');
    }

    const projectName = document.createElement('p');
    projectName.textContent = project.name;
    projectCard.appendChild(projectName);

    if (project.name !== 'Default') {
      const projectButtons = document.createElement('div');
      projectButtons.classList.add('project-buttons');

      const editButton = document.createElement('button');
      editButton.innerHTML = editIcon;
      editButton.classList.add('project-card-button');
      editButton.classList.add('edit-button');

      const deleteButton = document.createElement('button');
      deleteButton.innerHTML = closeIcon;
      deleteButton.classList.add('project-card-button');
      deleteButton.classList.add('delete-button');

      projectButtons.appendChild(editButton);
      projectButtons.appendChild(deleteButton);
      projectCard.appendChild(projectButtons);
      projectDiv.appendChild(projectCard);
      return;
    }

    // If default
    projectCard.appendChild(projectName);
    projectDiv.appendChild(projectCard);
  });
};

const renderProject = (project) => {
  currentProjectId = project.id;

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
    todoCard.dataset.id = todo.id;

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
    checkBox.checked = todo.isComplete;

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

    const deleteButton = document.createElement('button');
    deleteButton.innerHTML = closeIcon;
    deleteButton.classList.add('delete-button');
    deleteButton.classList.add('project-card-button');

    if (todo.isComplete) {
      todoCard.classList.add('completed');
    }

    todoLeftContainer.appendChild(priority);
    todoLeftContainer.appendChild(checkBox);
    todoLeftContainer.appendChild(title);
    todoRightContainer.appendChild(dueDate);
    todoRightContainer.appendChild(editButton);
    todoRightContainer.appendChild(deleteButton);
    todoCard.appendChild(todoLeftContainer);
    todoCard.appendChild(todoRightContainer);

    todoList.appendChild(todoCard);
  });
};

const setupEventListeners = (app) => {
  const todoList = document.querySelector('#todo-list');
  todoList.addEventListener('click', (event) => {
    const todoCard = event.target.closest('.todo-card');
    if (!todoCard) return;
    if (event.target.classList.contains('check-box')) {
      const project = app.getProject(currentProjectId);
      const todoId = todoCard.dataset.id;
      const todo = project.getTodo(todoId);
      todo.toggleComplete();
      todoCard.classList.toggle('completed');
      saveApp(app);
      return;
    }

    if (event.target.closest('.edit-button')) {
      const project = app.getProject(currentProjectId);
      const todoId = todoCard.dataset.id;
      const todo = project.getTodo(todoId);
      const todoTitle = todo.title;
      const todoDescription = todo.description;
      const todoDueDate = todo.dueDate;
      const todoPriority = todo.priority;

      const editTodoInput = document.querySelector('#edit-todo-input');
      const editTodoDescription = document.querySelector(
        '#edit-todo-description'
      );
      const editTodoDueDate = document.querySelector('#edit-todo-due-date');
      const editTodoPriority = document.querySelector('#edit-todo-priority');

      editTodoInput.value = todoTitle;
      editTodoDescription.value = todoDescription;
      editTodoDueDate.value = format(todoDueDate, 'yyyy-MM-dd');
      editTodoPriority.value = todoPriority;

      const editTodoModal = document.querySelector('#edit-todo-modal');
      editTodoModal.dataset.id = todoId;
      editTodoModal.showModal();
      return;
    }
    if (event.target.closest('.delete-button')) {
      const todoId = todoCard.dataset.id;
      const deleteTodoModal = document.querySelector('#delete-todo-modal');
      deleteTodoModal.dataset.id = todoId;
      deleteTodoModal.showModal();
    }
  });

  const projectDiv = document.querySelector('#project-div');
  projectDiv.addEventListener('click', (event) => {
    const projectCard = event.target.closest('.project-card');
    if (!projectCard) return;
    if (event.target.closest('.edit-button')) {
      const projectId = projectCard.dataset.id;
      const projectName = app.getProject(projectId).name;
      const editProjectModal = document.querySelector('#edit-project-modal');
      const editProjectInput = document.querySelector('#edit-project-input');
      editProjectModal.dataset.id = projectId;
      editProjectInput.value = projectName;
      editProjectModal.showModal();
      return;
    }
    if (event.target.closest('.delete-button')) {
      const projectId = projectCard.dataset.id;
      const deleteProjectModal = document.querySelector(
        '#delete-project-modal'
      );
      deleteProjectModal.dataset.id = projectId;
      deleteProjectModal.showModal();
      return;
    }
    const projectId = projectCard.dataset.id;
    renderProject(app.getProject(projectId));
    renderProjects(app.getAllProjects());
  });

  const addProjectSaveButton = document.querySelector(
    '#add-project-save-button'
  );
  addProjectSaveButton.addEventListener('click', (event) => {
    event.preventDefault();
    const dialog = document.querySelector('#add-project-modal');
    const form = document.forms['add-project-form'];
    const name = form['name'].value;
    app.addProject(name);
    saveApp(app);
    const allProjects = app.getAllProjects();
    renderProjects(allProjects);
    form.reset();
    dialog.close();
  });

  const editProjectSaveButton = document.querySelector(
    '#edit-project-save-button'
  );
  editProjectSaveButton.addEventListener('click', (event) => {
    event.preventDefault();
    const dialog = document.querySelector('#edit-project-modal');
    const projectId = dialog.dataset.id;
    const form = document.forms['edit-project-form'];
    const name = form['name'].value;
    const project = app.getProject(projectId);
    project.name = name;
    saveApp(app);
    const allProjects = app.getAllProjects();
    renderProjects(allProjects);
    if (currentProjectId === projectId) {
      renderProject(project);
    }
    form.reset();
    dialog.close();
  });

  const addTodoSaveButton = document.querySelector('#add-todo-save-button');
  addTodoSaveButton.addEventListener('click', (event) => {
    event.preventDefault();
    const project = app.getProject(currentProjectId);
    const dialog = document.querySelector('#add-todo-modal');
    const form = document.forms['add-todo-form'];
    const title = form['title'].value;
    const description = form['description'].value;
    const dueDate = form['due-date'].value;
    const priority = form['priority'].value;
    const newTodo = createTodo(title, description, dueDate, priority);
    project.addTodo(newTodo);
    renderProject(project);
    saveApp(app);
    form.reset();
    dialog.close();
  });

  const editTodoSaveButton = document.querySelector('#edit-todo-save-button');
  editTodoSaveButton.addEventListener('click', (event) => {
    event.preventDefault();
    const project = app.getProject(currentProjectId);
    const dialog = document.querySelector('#edit-todo-modal');
    const form = document.forms['edit-todo-form'];
    const title = form['title'].value;
    const description = form['description'].value;
    const dueDate = form['due-date'].value;
    const priority = form['priority'].value;

    const todoId = dialog.dataset.id;
    const todo = project.getTodo(todoId);
    todo.title = title;
    todo.description = description;
    todo.dueDate = dueDate;
    todo.priority = priority;

    renderProject(project);
    saveApp(app);
    form.reset();
    dialog.close();
  });

  const projectDeleteSaveButton = document.querySelector(
    '#project-delete-save-button'
  );
  projectDeleteSaveButton.addEventListener('click', () => {
    const deleteProjectModal = document.querySelector('#delete-project-modal');
    const deletedProjectId = deleteProjectModal.dataset.id;
    app.removeProject(deletedProjectId);
    saveApp(app);
    renderProjects(app.getAllProjects());
    if (currentProjectId === deletedProjectId) {
      renderProject(app.getDefaultProject());
    }
    deleteProjectModal.close();
  });

  const todoDeleteSaveButton = document.querySelector(
    '#todo-delete-save-button'
  );
  todoDeleteSaveButton.addEventListener('click', () => {
    const deleteTodoModal = document.querySelector('#delete-todo-modal');
    const todoId = deleteTodoModal.dataset.id;
    const project = app.getProject(currentProjectId);
    project.removeTodo(todoId);
    saveApp(app);
    renderProject(project);
    deleteTodoModal.close();
  });
};
