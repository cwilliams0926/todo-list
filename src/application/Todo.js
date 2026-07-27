import { parseISO } from 'date-fns';

export const createTodo = (
  initialTitle,
  initialDescription,
  initialDueDate,
  initialPriority
) => {
  const id = crypto.randomUUID();
  let title = initialTitle;
  let description = initialDescription;
  let isComplete = false;

  // Parse the due date
  let dueDate =
    typeof initialDueDate === 'string'
      ? parseISO(initialDueDate)
      : initialDueDate;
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
      dueDate = typeof newDate === 'string' ? parseISO(newDate) : newDate;
    },
    get priority() {
      return priority;
    },
    set priority(newPriority) {
      priority = newPriority;
    },
    get id() {
      return id;
    },
  };
};
