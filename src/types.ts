
export type Todo = {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
  completedAt: string | null;
};

export type TodoListOptions = {
  showAll: boolean;
};
