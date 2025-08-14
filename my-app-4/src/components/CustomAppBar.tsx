import { AppBar, Toolbar, IconButton, Typography, Button } from "@mui/material"
import { useAppStateContext } from "../context/AppState";

export const CustomAppBar = () => {
    const { loggedUser,toggleTheme } = useAppStateContext();
        
    return <AppBar position="static">
            <Toolbar>
                <IconButton
                    size="large"
                    edge="start"
                    color="inherit"
                    aria-label="menu"
                    sx={{ mr: 2 }}
                >
                </IconButton>
                <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                    {loggedUser?.login}
                </Typography>
                <Button variant="contained" onClick={toggleTheme}>
          Переключить тему
        </Button>
            </Toolbar>
        </AppBar>
}