import React from 'react';
import { useAtom } from 'jotai';
import { useForm, Controller } from 'react-hook-form';
import { Box, Drawer, TextField, Button, Typography, IconButton, Stack } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { isDrawerOpenAtom, editingTodoAtom } from '../../store/uiAtoms';
import { useTodos } from '../../hooks/useTodos';
import { TodoMapPicker } from '../../components/common/TodoMapPicker';

interface TodoFormValues {
  title: string;
  location?: { type: string; coordinates: number[] } | null;
}

export const TodoFormDrawer: React.FC = () => {
  const [isOpen, setIsOpen] = useAtom(isDrawerOpenAtom);
  const [editingTodo, setEditingTodo] = useAtom(editingTodoAtom);
  const { addTodo, editTodo } = useTodos();

  const { 
    register, 
    handleSubmit, 
    control,
    reset,
    formState: { errors, isValid } 
  } = useForm<TodoFormValues>({
    defaultValues: {
      title: '',
      location: null,
    },
    values: {
      title: editingTodo ? editingTodo.title : '',
      location: editingTodo?.location || null,
    },
    mode: 'onChange',
  });

  const handleClose = () => {
    setIsOpen(false);
    setEditingTodo(null);
    reset();
  };

  const onSubmit = async (data: TodoFormValues) => {
    if (editingTodo) {
      await editTodo({ id: editingTodo.id, ...data });
    } else {
      await addTodo(data);
    }
    handleClose();
  };

  return (
    <Drawer
      anchor="right"
      open={isOpen}
      onClose={handleClose}
      variant="temporary"
      PaperProps={{
        sx: { width: { xs: '100%', sm: 400 }, p: 3 },
      }}
    >
      <Box 
        component="form" 
        onSubmit={handleSubmit(onSubmit)} 
        sx={{ height: '100%', position: 'relative' }}
      >
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
          <Typography variant="h6">
            {editingTodo ? 'עריכת משימה' : 'משימה חדשה'}
          </Typography>
          <IconButton onClick={handleClose}>
            <CloseIcon />
          </IconButton>
        </Stack>

        <Stack spacing={3}>
          <TextField
            label="משימה חדשה"
            variant="outlined"
            fullWidth
            autoFocus
            {...register('title', { 
              required: 'שדה חובה',
              minLength: { value: 2, message: 'מינימום 2 תווים' }
            })}
            error={!!errors.title}
            helperText={errors.title?.message}
          />

          {/* חיבור המפה לטופס דרך ה-Controller */}
          <Box>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              בחר מיקום על המפה (אופציונלי):
            </Typography>
            <Controller
              name="location"
              control={control}
              render={({ field }) => (
                <TodoMapPicker value={field.value} onChange={field.onChange} />
              )}
            />
          </Box>
        </Stack>

        <Box sx={{ position: 'absolute', bottom: 20, left: 20, right: 20 }}>
          <Button
            type="submit"
            variant="contained"
            fullWidth
            size="large"
            disabled={!isValid}
          >
            {editingTodo ? 'עדכן משימה' : 'צור משימה'}
          </Button>
        </Box>
      </Box>
    </Drawer>
  );
};