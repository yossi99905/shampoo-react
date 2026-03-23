import React from 'react';
import { Box, Typography, Paper } from '@mui/material';

export const LazyPage: React.FC = () => {
  return (
    <Box sx={{ p: 3, textAlign: 'center' }}>
      <Paper sx={{ p: 5, display: 'inline-block', mt: 4 }}>
        <Typography variant="h4" color="primary" gutterBottom>
            lazy page
        </Typography>
      </Paper>
    </Box>
  );
}