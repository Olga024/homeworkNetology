import { AccountCircle } from "@mui/icons-material"
import { AppBar, Box, IconButton, Menu, MenuItem, Toolbar, Typography } from "@mui/material"
import { useCallback, useState } from "react";
import { useAppState } from "../context/AppStateContext";
import { doLogout } from "../api/login";
import { UserProfileDialog } from "./UserProfileDialog";

export const CustomAppBar = () => {
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

    const {
        loggedUser, theme, setTheme
    } = useAppState();

    const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleThemeChange = useCallback(() => {
        setTheme(theme === 'light' ? 'dark' : 'light');
        handleClose();
    }, [setTheme, theme, handleClose]);

    const handleLogout = () => {
        doLogout().then(() => {
            window.location.reload();
        }).catch(console.error)
    };

    const handleProfileButton = useCallback(() => {
        setIsProfileOpen(true);
    }, [setIsProfileOpen]);

    return <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static" sx={{ width: '100%' }}>
            <Toolbar>
                <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                    {loggedUser?.login}
                </Typography>
                <div>
                    <IconButton
                        size="large"
                        aria-label="account of current user"
                        aria-controls="menu-appbar"
                        aria-haspopup="true"
                        onClick={handleMenu}
                        color="inherit"
                    >
                        <AccountCircle />
                    </IconButton>
                    <Menu
                        id="menu-appbar"
                        anchorEl={anchorEl}
                        anchorOrigin={{
                            vertical: 'top',
                            horizontal: 'right',
                        }}
                        keepMounted
                        transformOrigin={{
                            vertical: 'top',
                            horizontal: 'right',
                        }}
                        open={Boolean(anchorEl)}
                        onClose={handleClose}
                    >
                        <MenuItem onClick={handleThemeChange}>Switch to {theme === 'light' ? 'dark' : 'light'} theme</MenuItem>
                        <MenuItem onClick={handleProfileButton}>Profile</MenuItem>
                        <MenuItem onClick={handleLogout}>LOGOUT</MenuItem>
                    </Menu>
                </div>
            </Toolbar>
        </AppBar>
        <UserProfileDialog
            isOpen={isProfileOpen}
            setIsOpen={setIsProfileOpen}
        />
    </Box>
}