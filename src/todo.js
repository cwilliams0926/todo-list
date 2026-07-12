export const createTodo = (title, description, dueDate, priority) => {
  let isComplete = false;

  const toggleComplete = () => {
    isComplete = !isComplete;
  };

  return {
    toggleComplete,
    get title() {
      return title;
    },
    get isComplete() {
      return isComplete;
    },
  };
};
