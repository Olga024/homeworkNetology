import { createTheme } from "@mui/material";

export const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#ffc107', // Основной цвет
    },
    secondary: {
      main: '#f50057', // Вторичный цвет
    },
  },
});

export const lightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2', // Другой основной цвет
    },
    secondary: {
      main: '#8bc34a', // Еще один вторичный цвет
    },
  },
});

export default { foo: 'bar' }