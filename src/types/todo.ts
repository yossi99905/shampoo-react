export interface Todo {
  id: string;
  title: string;
  isCompleted: boolean;
  createdAt: string;
  location?: { 
    type: string; 
    coordinates: number[]; 
  } | null;
}