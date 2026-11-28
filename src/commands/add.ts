
import { addTodo } from "../storage/todos.js";

export async function addCommand(title: string): Promise<void> {
  if (!title.trim()) {
    throw new Error('Please provide a todo title. Example: todo add "Learn Node.js"');
  }

  const todo = await addTodo(title.trim());

  console.log(`Todo added successfully!`);
  console.log(`[${todo.id}] ${todo.title}`);
}
