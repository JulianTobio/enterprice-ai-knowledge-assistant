'use client';
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  cssVariables: true,
  palette: {
    primary: {
      main: '#3f51b5',
      contrastText: '#ffffff'
    },
  },
});

export default theme;