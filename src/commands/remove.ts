
import { deleteTodo } from "../storage/todos.js";

export async function removeCommand(id: string): Promise<void> {
  if (!id) {
    throw new Error("Please provide a todo ID. Example: todo remove abc12345");
  }

  const todo = await deleteTodo(id);

  if (!todo) {
    throw new Error(`Todo with ID "${id}" was not found.`);
  }

  console.log(`Todo removed successfully!`);
  console.log(`[${todo.id}] ${todo.title}`);
}
