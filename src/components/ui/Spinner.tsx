import React from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';

export const Spinner: React.FC = () => (
  <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mt: 10 }}>
    <CircularProgress size={60} thickness={4} />
    <Typography variant="h6" sx={{ mt: 2, color: 'text.secondary' }}>
        loading
    </Typography>
  </Box>
);