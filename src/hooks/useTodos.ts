import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { todoService } from "../services/apiTodoService";

export interface TodoPayload {
  title: string;
  location?: { type: string; coordinates: number[] } | null;
}

export const useTodos = () => {
  const queryClient = useQueryClient();

  const {
    data: todos = [],
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["todos"],
    queryFn: todoService.getTodos,
  });

  const { mutateAsync: addTodo } = useMutation({
    mutationFn: (data: TodoPayload) => todoService.addTodo(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  const { mutateAsync: editTodo } = useMutation({
    mutationFn: ({ id, ...data }: { id: string } & TodoPayload) => 
      todoService.editTodo(id, data),
    
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
  });

  const { mutateAsync: toggleTodo } = useMutation({
    mutationFn: (id: string) => todoService.toggleTodo(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  const { mutateAsync: deleteTodo } = useMutation({
    mutationFn: (id: string) => todoService.deleteTodo(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  const errorMessage =
    error instanceof Error ? error.message : error ? "An error occurred" : null;

  return {
    todos,
    isLoading,
    error: errorMessage,
    refetch,
    addTodo,
    editTodo,
    toggleTodo,
    deleteTodo,
  };
};