import { IconButton, InputBase, Paper } from "@mui/material";
import SearchIcon from '@mui/icons-material/Search';
import { StyledSearch } from "../styled/StyledSearch";
import { useCallback, useContext } from "react";
import { useSearchState } from "../context/SearchStateContext";
import { StyledResult } from "../styled/StyledResult";

export const Search = () => {

    const { searchString, searchResults, setSearchString, getSearchResult } = useSearchState();

    const handleSearchInput = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
        // @ts-expect-error
        setSearchString(e.target.value);
    }, [searchString, setSearchString]);

    const handleSearchButton = useCallback(() => {
        getSearchResult();
    }, [searchString, getSearchResult]);

    return <>
        {searchResults.length > 0
            ? <StyledResult>
                <Paper
                    component="form"
                    sx={{
                        p: '2px 4px',
                        display: 'flex',
                        alignItems: 'center',
                        width: 400
                    }}
                >
                    <InputBase
                        sx={{ ml: 1, flex: 1 }}
                        placeholder="Search"
                        value={searchString}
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

            </StyledResult>
            : <StyledSearch>

                <Paper
                    component="form"
                    sx={{
                        p: '2px 4px',
                        display: 'flex',
                        alignItems: 'center',
                        width: 400
                    }}
                >
                    <InputBase
                        sx={{ ml: 1, flex: 1 }}
                        placeholder="Search"
                        value={searchString}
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
        }
    </>
}