import { createTheme, ThemeProvider } from "@mui/material";
import React, { ProviderProps, useEffect, useState } from "react";
import { useContext } from "react";
import { baseTheme } from "../themes/baseTheme";
import { TUser } from "../api/types";
import { getUser } from "../api/login";

const getThemeByName = (themeName: string) => {
    return baseTheme;
}

type TAppStateContext = {
    loggedUser: null | TUser;
    setLoggedUser: (user: null | TUser) => void;
};

// @ts-expect-error
const Context = React.createContext<TAppStateContext>(null);

export const AppStateProvider = ({ children }: ProviderProps<any>) => {
    const [loggedUser, setLoggedUser] = useState<TAppStateContext['loggedUser']>(null);
    const [theme, setTheme] = useState('light');

    useEffect(() => {
        getUser().then(setLoggedUser).catch(console.error);
    },[]);

    return <Context.Provider value={{
        loggedUser,
        setLoggedUser,
    }}>
        <ThemeProvider theme={createTheme(getThemeByName(theme))}>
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