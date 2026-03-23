import axios from "axios";
import type { Todo } from "../types/todo";

export interface CreateTodoDTO {
  title: string;
  location?: { type: string; coordinates: number[] } | null;
}

export interface ITodoService {
  getTodos(): Promise<Todo[]>;
  addTodo(data: CreateTodoDTO): Promise<Todo>;
  editTodo(id: string, data: CreateTodoDTO): Promise<Todo>;
  toggleTodo(id: string): Promise<Todo>;
  deleteTodo(id: string): Promise<void>;
}

const API_URL = "http://localhost:3000/tasks";

export const todoService: ITodoService = {
  getTodos: async (): Promise<Todo[]> => {
    const response = await axios.get(API_URL);
    return response.data;
  },

  addTodo: async (data: CreateTodoDTO): Promise<Todo> => {
    const response = await axios.post(API_URL, data);
    return response.data;
  },

  editTodo: async (id: string, data: CreateTodoDTO): Promise<Todo> => {
    const response = await axios.patch(`${API_URL}/${id}`, data);
    return response.data;
  },

  toggleTodo: async (id: string): Promise<Todo> => {
    const response = await axios.patch(`${API_URL}/${id}/toggle`);
    return response.data;
  },

  deleteTodo: async (id: string): Promise<void> => {
    await axios.delete(`${API_URL}/${id}`);
  },
};