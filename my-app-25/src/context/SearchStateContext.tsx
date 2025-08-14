import React, { createContext, ProviderProps, useCallback, useContext, useState } from "react";

export type TSearchResultItem = {
    id: number;
    gosNomer: string;
    vin: string;
}

type TSearchStateContext = {
    searchString: string;
    searchResults: TSearchResultItem[];
    setSearchString: (searchString: string) => void;
    getSearchResult: () => void;
}
// @ts-expect-error
const Context = createContext<TSearchStateContext>({})

export const SearchStateProvider = ({ children }: ProviderProps<{}>) => {
    const [searchString, setSearchString] = useState<string>('');
    const [searchResults, setSearchResults] = useState<TSearchResultItem[]>([]);

    const getSearchResult = useCallback(()=>{

    },[]);

    return <Context.Provider value={{
        searchString,
        searchResults,
        getSearchResult,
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