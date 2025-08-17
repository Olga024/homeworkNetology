import { AppBar, Box, FormControlLabel, FormGroup, IconButton, InputBase, Menu, MenuItem, Paper, Switch, Toolbar, Typography } from "@mui/material";
import SearchIcon from '@mui/icons-material/Search';
import { StyledSearch } from "../styled/StyledSearch";
import { useCallback, useState } from "react";
import { useSearchState } from "../context/SearchStateContext";
import { StyledResult } from "../styled/StyledResult";
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { TSearchResultItem } from "../api/types";
import { AccountCircle } from "@mui/icons-material";
import MenuIcon from '@mui/icons-material/Menu';
import { useAppState } from "../context/AppStateContext";

const columns: GridColDef<TSearchResultItem>[] = [
    {
        field: 'id',
        headerName: 'ID',
        width: 90
    },
    {
        field: 'gosNumber',
        headerName: 'Gos Number',
        flex: 1,
    },
    {
        field: 'vin',
        headerName: 'VIN',
        flex: 1,
    },
];

export const Search = () => {
    const {
        searchString,
        searchResults,
        setSearchString,
        getSearchResult,
    } = useSearchState();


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
                flex:'1',
            }
            : {
                paddingTop: 'calc(50vh - 70px)',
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
                    //padding: '20px',
                    borderWidth: '1px',
                }
                : {
                    height: '0px',
                }
            }
        >
            <DataGrid
                rows={searchResults}
                columns={columns}
                initialState={{
                    pagination: {
                        paginationModel: {
                            pageSize: 10,
                        },
                    },
                }}
                pageSizeOptions={[5]}
                checkboxSelection
                disableRowSelectionOnClick
            />
        </StyledResult>
    </StyledSearch>
}