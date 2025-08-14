import { PaletteMode, ThemeProvider } from "@mui/material";
import {
    createContext,
    ProviderProps,
    useCallback,
    useContext,
    useState
} from "react";
import { lightTheme, darkTheme } from "../themes";

export type TUser = {
    id: number;
    login: string;
    role?: string[];
}

type TAppStateContext = {
    loggedUser: TUser | null,
    setLoggedUser: React.Dispatch<TUser>,
    toggleTheme: () => void,
}

// @ts-expect-error
const Context = createContext<TAppStateContext>(null);

export const AppStateProvider = ({ children }: ProviderProps<any>) => {
    const [loggedUser, setLoggedUser] = useState<TAppStateContext['loggedUser']>(null);
    const [themeMode, setThemeMode] = useState<PaletteMode>('light');

    const toggleTheme = useCallback(() => {
        setThemeMode((prevMode) => (prevMode === 'light' ? 'dark' : 'light'));
    }, [setThemeMode]);


    return (<ThemeProvider theme={themeMode === 'light' ? lightTheme : darkTheme}>
        <Context.Provider value={{
            loggedUser,
            setLoggedUser,
            toggleTheme
        }}>
            {children}
        </Context.Provider>
    </ThemeProvider>);
}

export const useAppStateContext = () => {
    const context = useContext(Context);
    if (!context) {
        throw new Error('useAppStateContext must be used within a AppStateProvider');
    }
    return context;
}