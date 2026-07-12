export const createProject = (name) => {
  const todos = [];
  const addTodo = (todo) => {
    todos.push(todo);
  };
  return { name, addTodo };
};
