export const createProject = (name) => {
  const todos = [];

  const getTodo = (title) => {
    return todos.find((todo) => todo.title === title);
  };

  const getTodos = () => [...todos];

  const addTodo = (title) => {
    todos.push(title);
  };

  const removeTodo = (title) => {
    const index = todos.indexOf(getTodo(title));
    if (index === -1) {
      console.log(`No todo found named "${title}"`);
      return;
    }
    todos.splice(index, 1);
  };

  return { name, getTodo, getTodos, addTodo, removeTodo };
};
