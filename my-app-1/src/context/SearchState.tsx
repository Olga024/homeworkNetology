import { createContext, ProviderProps, useContext, useEffect, useState } from "react";
import { getDummySearchResult } from "../mock/dummySearchResult";

export type TSearchResultItem = {
    id: number;
    tradeMark: string;
    vin: string;
    stateNumber: string;
    owner: string;
}

type TSearchStateContext = {
    searchString: string;
    setSearchString: React.Dispatch<string>;
    searchResult: TSearchResultItem[]
};

// @ts-expect-error
const Context = createContext<TSearchStateContext>(null);


export const SearchStateProvider = ({ children }: ProviderProps<{}>) => {
    const [searchString, setSearchString] = useState<TSearchStateContext['searchString']>('');
    const [searchResult, setSearchResult] = useState<TSearchStateContext['searchResult']>([]);

    useEffect(() => {
        if (searchString.length > 0) {
            setSearchResult(getDummySearchResult(searchString));
        } else {
            setSearchResult([]);
        }
    }, [searchString, setSearchResult]);


    return (
        <Context.Provider value={{
            searchResult,
            searchString,
            setSearchString,
        }}>
            {children}
        </Context.Provider>
    )
}

export const useSearchStateContext = () => {
    const context = useContext(Context);
    if (context === undefined) {
        throw new Error('useSearchStateContext must be used within a SearchStateProvider');
    }
    return context;
}