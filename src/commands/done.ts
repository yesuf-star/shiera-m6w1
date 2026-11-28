
import { completeTodo } from "../storage/todos.js";

export async function doneCommand(id: string): Promise<void> {
  if (!id) {
    throw new Error("Please provide a todo ID. Example: todo done abc12345");
  }

  const todo = await completeTodo(id);

  if (!todo) {
    throw new Error(`Todo with ID "${id}" was not found.`);
  }

  console.log(`Todo completed!`);
  console.log(`[${todo.id}]  ${todo.title}`);
}
