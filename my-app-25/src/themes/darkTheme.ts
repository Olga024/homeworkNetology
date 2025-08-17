import { createTheme } from "@mui/material";
import { baseTheme } from "./baseTheme";

export const darkTheme = createTheme({
    ...baseTheme,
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