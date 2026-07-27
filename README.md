# todo-list

A simple todo list web app

# How it's made

**Tech Used**: HTML, CSS, and JavaScript

The first step was creating the logic for the system without touching the DOM at all. Using ES6 modules, the Todo.js,
Project.js, and app.js files were created. These house factory functions that control the entire application. Todo.js creates
todos, Project.js creates projects, and app.js creates the app itself. This functionality was ironed out first. Then, DOM
manipulation was tackled. There is a single domController.js that exports a function for initializing the DOM controller. There are
functions for rendering projects on the left, rendering the current project on the right, and setting up the event listeners. The biggest
portion was setting up the event listeners. At the end, bugs were ironed out and local storage was added.

# Lessons learned

This was by far the hardest Odin project yet. It made me spend hours at my computer just thinking, not even coding. I learned a lot
about how ES6 modules are used, how to better organize my code, and how to actually put together an application.
