export const createProject = (initialName) => {
  const todos = [];
  const id = crypto.randomUUID();
  let name = initialName;

  const getTodo = (id) => {
    return todos.find((todo) => todo.id === id);
  };

  const getTodos = () => [...todos];

  const addTodo = (todo) => {
    if (!todo) {
      console.log('Invalid todo.');
      return;
    }
    todos.push(todo);
  };

  const removeTodo = (id) => {
    const index = todos.indexOf(getTodo(id));
    if (index === -1) {
      console.log(`No todo found with id ${id}`);
      return;
    }
    todos.splice(index, 1);
  };

  return {
    getTodo,
    getTodos,
    addTodo,
    removeTodo,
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
