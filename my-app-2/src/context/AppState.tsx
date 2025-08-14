import { createContext, ReactNode, useContext, useState } from "react";

type TUser = {
    id: string;
    login: string;
}

type TAppStateContext = {
    loggedUser: TUser | null;
    setloggedUser: (user: TUser) => void;
}

// @ts-expect-error
const Context = createContext<TAppStateContext>(null);

export const AppStateProvider = ({ children }: { children: ReactNode }) => {
    const [loggedUser, setloggedUser] = useState<TUser | null>(null);
    return <Context.Provider
        value={{
            loggedUser,
            setloggedUser,
        }}
    >
        {children}
    </Context.Provider>;

}

export const useAppStateContext = () => {
    const context = useContext(Context);
    if (context === undefined) {
        throw new Error('useAppStateContext must be used within a AppStateProvider');
    }
    return context;
}

