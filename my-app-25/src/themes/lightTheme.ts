import { createTheme } from "@mui/material";
import { baseTheme } from "./baseTheme";

export const lightTheme = createTheme({
    ...baseTheme,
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