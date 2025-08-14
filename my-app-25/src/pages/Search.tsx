import { IconButton, InputBase, Paper } from "@mui/material";
import SearchIcon from '@mui/icons-material/Search';
import { StyledSearch } from "../styled/StyledSearch";
import { useCallback, useContext } from "react";
import { useSearchState } from "../context/SearchStateContext";

export const Search = () => {

    const { searchString, setSearchString, getSearchResult } = useSearchState();

    const handleSearchInput = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
        // @ts-expect-error
        setSearchString(e.target.value);
    }, [searchString, setSearchString]);

    const handleSearchButton = useCallback(() => {
        getSearchResult();
    }, [searchString, getSearchResult]);

    return <>
        <StyledSearch>
            <Paper
                component="form"
                sx={{
                    p: '2px 4px',
                    display: 'flex',
                    alignItems: 'center',
                    width: 400
                }}
            >
                <IconButton sx={{ p: '10px' }} aria-label="menu">
                </IconButton>
                <InputBase
                    sx={{ ml: 1, flex: 1 }}
                    placeholder="Search"
                    onKeyUp={handleSearchInput}
                />
                <IconButton
                    type="button"
                    sx={{ p: '10px' }}
                    aria-label="search"
                    onClick={handleSearchButton}
                >
                    <SearchIcon />
                </IconButton>
            </Paper>
        </StyledSearch>
    </>
}