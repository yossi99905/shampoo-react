import { atom } from 'jotai';
import type { Todo } from '../types/todo';

export const isDrawerOpenAtom = atom<boolean>(false);
export const editingTodoAtom = atom<Todo | null>(null);