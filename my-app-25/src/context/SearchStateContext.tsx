import React, { createContext, ProviderProps, useContext, useState } from "react";

export type TSearchResultItem = {
    id: number;
    gosNomer: string;
    vin: string;
}

type TSearchStateContext = {
    searchString: string;
    searchResults: TSearchResultItem[];
    setSearchString: (searchString: string) => void;
    setSearchResults: (searchResults: TSearchResultItem[]) => void;
}
// @ts-expect-error
const Context = createContext<TSearchStateContext>({})

export const SearchStateProvider = ({ children }: ProviderProps<{}>) => {
    const [searchString, setSearchString] = useState<string>('');
    const [searchResults, setSearchResults] = useState<TSearchResultItem[]>([]);

    return <Context.Provider value={{
        searchString,
        searchResults,
        setSearchResults,
        setSearchString,
    }}>
        {children}
    </Context.Provider>;
}

export const useSearchState = () => {
    const context = useContext(Context);
    if (!context) {
        throw new Error(
            'useSearchState must be used within a SearchStateProvider'
        )
    }
    return context;
}