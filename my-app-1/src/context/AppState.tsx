import { createContext, ProviderProps, useContext, useState } from "react"

type TAppStateContext = {
    loggedUser: any;
    setLoggedUser: React.Dispatch<any>;
};

// @ts-expect-error
const Context = createContext<TAppStateContext>(null);

type TAppStateContextParams = {
};

export const AppStateProvider = ({ children }: ProviderProps<TAppStateContextParams>) => {
    const [loggedUser, setLoggedUser] = useState<TAppStateContext['loggedUser']>(null);
    return (
        <Context.Provider value={{
            loggedUser, setLoggedUser
        }}>
            {children}
        </Context.Provider>
    )
}

export const useAppStateContext = () => {
    const context = useContext(Context);
    if (context === undefined) {
        throw new Error('useAppStateContext must be used within a AppStateProvider');
    }
    return context;
}