import { createTheme, ThemeProvider } from "@mui/material";
import React, { ProviderProps, useState } from "react";
import { useContext } from "react";
import { baseTheme } from "../themes/baseTheme";

const getThemeByName = (themeName: string) => {
    return baseTheme;
}


export type TUser = {
    id: string,
    name: string,
    email: string,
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