import "dotenv/config";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { randomUUID } from "node:crypto";
import type { Todo } from "../types.js";

const TODO_FILE = resolve(process.env.TODO_FILE ?? "./data/todos.json");

function isTodo(value: unknown): value is Todo {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const todo = value as Record<string, unknown>;

  return (
    typeof todo.id === "string" &&
    typeof todo.title === "string" &&
    typeof todo.completed === "boolean" &&
    typeof todo.createdAt === "string" &&
    (typeof todo.completedAt === "string" || todo.completedAt === null)
  );
}

function validateTodos(data: unknown): Todo[] {
  if (!Array.isArray(data) || !data.every(isTodo)) {
    throw new Error("Todo data file is invalid or corrupted.");
  }

  return data;
}

export async function readTodos(): Promise<Todo[]> {
  try {
    const content = await readFile(TODO_FILE, "utf8");
    const data: unknown = JSON.parse(content);

    return validateTodos(data);
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "ENOENT"
    ) {
      return [];
    }

    if (error instanceof SyntaxError) {
      throw new Error("Todo data file contains invalid JSON.");
    }

    throw error;
  }
}

export async function writeTodos(todos: Todo[]): Promise<void> {
  await mkdir(dirname(TODO_FILE), { recursive: true });

  const tempFile = `${TODO_FILE}.${randomUUID()}.tmp`;
  const content = JSON.stringify(todos, null, 2);

  try {
    await writeFile(tempFile, content, "utf8");
    await rename(tempFile, TODO_FILE);
  } catch (error) {
    throw error;
  }
}

export async function addTodo(title: string): Promise<Todo> {
  const todos = await readTodos();

  const newTodo: Todo = {
    id: randomUUID().slice(0, 8),
    title,
    completed: false,
    createdAt: new Date().toISOString(),
    completedAt: null
  };

  todos.push(newTodo);
  await writeTodos(todos);

  return newTodo;
}

export async function completeTodo(id: string): Promise<Todo | null> {
  const todos = await readTodos();
  const todo = todos.find((item) => item.id === id);

  if (!todo) {
    return null;
  }

  if (!todo.completed) {
    todo.completed = true;
    todo.completedAt = new Date().toISOString();
    await writeTodos(todos);
  }

  return todo;
}

export async function deleteTodo(id: string): Promise<Todo | null> {
  const todos = await readTodos();
  const todo = todos.find((item) => item.id === id);

  if (!todo) {
    return null;
  }

  const updatedTodos = todos.filter((item) => item.id !== id);
  await writeTodos(updatedTodos);

  return todo;
}
