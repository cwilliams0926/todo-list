export const createTodo = (
  initialTitle,
  initialDescription,
  initialDueDate,
  initialPriority
) => {
  let title = initialTitle;
  let description = initialDescription;
  let isComplete = false;
  let dueDate = initialDueDate;
  let priority = initialPriority;

  const toggleComplete = () => {
    isComplete = !isComplete;
  };

  return {
    toggleComplete,
    get title() {
      return title;
    },
    set title(newTitle) {
      title = newTitle;
    },
    get isComplete() {
      return isComplete;
    },
    get description() {
      return description;
    },
    set description(newDescription) {
      description = newDescription;
    },
    get dueDate() {
      return dueDate;
    },
    set dueDate(newDate) {
      dueDate = newDate;
    },
    get priority() {
      return priority;
    },
  };
};
