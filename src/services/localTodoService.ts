import { v4 as uuidv4 } from "uuid";
import type { ITodoService } from "./apiTodoService";
import type { Todo } from "../types/todo";

const STORAGE_KEY = "todo_app_data";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export class LocalTodoService implements ITodoService {
  private getFromStorage(): Todo[] {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  private saveToStorage(todos: Todo[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }

  async getTodos(): Promise<Todo[]> {
    await delay(300);
    return this.getFromStorage();
  }

  async addTodo(title: string): Promise<Todo> {
    await delay(300);
    const todos = this.getFromStorage();
    const newTodo: Todo = {
      id: uuidv4(),
      title,
      isCompleted: false,
      createdAt: new Date().toISOString(),
    };

    this.saveToStorage([...todos, newTodo]);
    return newTodo;
  }

  async toggleTodo(id: string): Promise<Todo> {
    await delay(200);
    const todos = this.getFromStorage();
    let updatedTodo: Todo | null = null;

    const updatedTodos = todos.map((todo) => {
      if (todo.id === id) {
        updatedTodo = { ...todo, isCompleted: !todo.isCompleted };
        return updatedTodo;
      }
      return todo;
    });

    if (!updatedTodo) throw new Error("Todo not found");

    this.saveToStorage(updatedTodos);
    return updatedTodo;
  }

  async deleteTodo(id: string): Promise<void> {
    await delay(200);
    const todos = this.getFromStorage();
    const filteredTodos = todos.filter((todo) => todo.id !== id);
    this.saveToStorage(filteredTodos);
  }
}

export const todoService = new LocalTodoService();
