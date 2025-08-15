import { IconButton, InputBase, Paper } from "@mui/material";
import SearchIcon from '@mui/icons-material/Search';
import { StyledSearch } from "../styled/StyledSearch";
import { useCallback } from "react";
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

    return <StyledSearch
        style={searchResults.length > 0
            ? {
                paddingTop: '10px',
                paddingBottom: '10px',
            }
            : {
                paddingTop: 'calc(50vh)',
                paddingBottom: 'calc(50vh)',
            }
        }
    >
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
        <StyledResult
            style={searchResults.length > 0
                ? {
                    height: '100%',
                    visibility: 'visible',
                    padding: '20px',
                    borderWidth: '1px',
                }
                : {
                    height: '0px',
                }
            }
        >
            {searchResults.length}
        </StyledResult>
    </StyledSearch>
}