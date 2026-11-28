
import { readTodos } from "../storage/todos.js";

export async function listCommand(showAll: boolean): Promise<void> {
  const todos = await readTodos();

  const filteredTodos = showAll ? todos : todos.filter((todo) => !todo.completed);

  if (filteredTodos.length === 0) {
    console.log(showAll ? "No todos found." : "No pending todos.");
    return;
  }

  console.log("\nYour Todos:\n");

  filteredTodos.forEach((todo) => {
    const status = todo.completed ? "✓" : "X";
    console.log(`[${status}] ${todo.id} - ${todo.title}`);
  });

  console.log(`\nTotal: ${filteredTodos.length}`);
}
