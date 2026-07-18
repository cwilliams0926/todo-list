export const createProject = (initialName) => {
  const todos = [];
  const id = crypto.randomUUID();
  let name = initialName;

  const getTodo = (todoId) => {
    return todos.find((todo) => todo.id === todoId);
  };

  const getTodos = () => [...todos];

  const addTodo = (todo) => {
    if (!todo) {
      console.log('Invalid todo.');
      return;
    }
    todos.push(todo);
  };

  const removeTodo = (todoId) => {
    const index = todos.findIndex((todo) => todo.id === todoId);
    if (index === -1) {
      console.log(`No todo found with id ${todoId}`);
      return;
    }
    todos.splice(index, 1);
  };

  const displayTodoTitles = () => {
    const todoTitles = todos.map((todo) => todo.title);
    console.log(todoTitles);
  };

  return {
    getTodo,
    getTodos,
    addTodo,
    removeTodo,
    displayTodoTitles,
    get name() {
      return name;
    },
    set name(newName) {
      name = newName;
    },
    get id() {
      return id;
    },
  };
};
