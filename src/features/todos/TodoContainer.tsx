import React from 'react';
import { useSetAtom } from 'jotai';
import { Container, Typography, Button, Stack } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { TodoTable } from './TodoTable';
import { TodoFormDrawer } from './TodoFormDrawer';
import { isDrawerOpenAtom, editingTodoAtom } from '../../store/uiAtoms';

export const TodoContainer: React.FC = () => {
  const setIsDrawerOpen = useSetAtom(isDrawerOpenAtom);
  const setEditingTodo = useSetAtom(editingTodoAtom);

  const handleAddNew = () => {
    setEditingTodo(null);
    setIsDrawerOpen(true);
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={4}>
        <Typography variant="h4" component="h1" fontWeight="bold">
          רשימת משימות
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleAddNew}
          size="large"
        >
          משימה חדשה
        </Button>
      </Stack>

      <TodoTable />
      <TodoFormDrawer />
    </Container>
  );
};