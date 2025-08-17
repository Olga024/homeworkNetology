import { ThemeProvider } from "@mui/material";
import React, { ProviderProps, useEffect, useState } from "react";
import { useContext } from "react";
import { TUser } from "../api/types";
import { getUser } from "../api/login";
import { darkTheme } from "../themes/darkTheme";
import { lightTheme } from "../themes/lightTheme";

type TAppStateContext = {
    loggedUser: null | TUser;
    setLoggedUser: (user: null | TUser) => void;
    theme: string;
    setTheme: (theme: string) => void;
};

// @ts-expect-error
const Context = React.createContext<TAppStateContext>(null);

export const AppStateProvider = ({ children }: ProviderProps<any>) => {
    const [loggedUser, setLoggedUser] = useState<TAppStateContext['loggedUser']>(null);
    const [theme, setTheme] = useState('light');

    useEffect(() => {
        getUser().then(setLoggedUser).catch(console.error);
    }, []);

    return <Context.Provider value={{
        loggedUser,
        setLoggedUser,
        theme,
        setTheme,
    }}>
        <ThemeProvider theme={theme === 'light' ? lightTheme : darkTheme}>
            {children}
        </ThemeProvider>
    </Context.Provider>
}

export const useAppState = () => {
    const context = useContext(Context)
    if (!context) {
        throw new Error(
            "useAppState must be used within a AppStateProvider"
        )
    }
    return context;
};