import { atom } from 'jotai';
import type { Todo } from '../types/todo';

// const initData : Todo[] = [
//     {
//         id: "a",
//         title: "a",
//         isCompleted: false,
//         createdAt: "2026-03-19T11:22:06.153Z",
//     },
//     {
//         id: "a",
//         title: "a",
//         isCompleted: false,
//         createdAt: "2026-03-19T11:22:06.153Z",
//     },
//     {
//         id: "a",
//         title: "a",
//         isCompleted: false,
//         createdAt: "2026-03-19T11:22:06.153Z",
//     },
//     {
//         id: "a",
//         title: "a",
//         isCompleted: false,
//         createdAt: "2026-03-19T11:22:06.153Z",
//     },
//     {
//         id: "a",
//         title: "a",
//         isCompleted: false,
//         createdAt: "2026-03-19T11:22:06.153Z",
//     },
//     {
//         id: "a",
//         title: "a",
//         isCompleted: false,
//         createdAt: "2026-03-19T11:22:06.153Z",
//     },
//     {
//         id: "a",
//         title: "a",
//         isCompleted: false,
//         createdAt: "2026-03-19T11:22:06.153Z",
//     },
//     {
//         id: "a",
//         title: "a",
//         isCompleted: false,
//         createdAt: "2026-03-19T11:22:06.153Z",
//     },
//     {
//         id: "a",
//         title: "a",
//         isCompleted: false,
//         createdAt: "2026-03-19T11:22:06.153Z",
//     },
//     {
//         id: "a",
//         title: "a",
//         isCompleted: false,
//         createdAt: "2026-03-19T11:22:06.153Z",
//     },
//     {
//         id: "a",
//         title: "a",
//         isCompleted: false,
//         createdAt: "2026-03-19T11:22:06.153Z",
//     },
//     {
//         id: "a",
//         title: "a",
//         isCompleted: false,
//         createdAt: "2026-03-19T11:22:06.153Z",
//     },
//     {
//         id: "a",
//         title: "a",
//         isCompleted: false,
//         createdAt: "2026-03-19T11:22:06.153Z",
//     },
//     {
//         id: "a",
//         title: "a",
//         isCompleted: false,
//         createdAt: "2026-03-19T11:22:06.153Z",
//     },
//     {
//         id: "a",
//         title: "a",
//         isCompleted: false,
//         createdAt: "2026-03-19T11:22:06.153Z",
//     },
//     {
//         id: "a",
//         title: "a",
//         isCompleted: false,
//         createdAt: "2026-03-19T11:22:06.153Z",
//     }
// ]

// export const todosAtom = atomWithStorage<Todo[]>('my-local-key',initData);
export const todosAtom = atom<Todo[]>();
export const isLoadingAtom = atom<boolean>(false);
export const errorAtom = atom<string | null>(null);