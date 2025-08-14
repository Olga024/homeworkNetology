import AppBar from "@mui/material/AppBar"
import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import IconButton from "@mui/material/IconButton"
import Toolbar from "@mui/material/Toolbar"
import Typography from "@mui/material/Typography"
import MenuIcon from '@mui/icons-material/Menu';
import { useAppStateContext } from "../context/AppState"
import { InputBase, Paper } from "@mui/material"
import SearchIcon from '@mui/icons-material/Search';
import { useCallback, useState } from "react"
import { doSearch, TSearchResult } from "../api/search"
import { SearchResult } from "./SearchResult"


export const Search = () => {
    const [searchResult, setSearchResult] = useState<TSearchResult[]>([]);
    const [currentSearchValue, setCurrentSearchValue] = useState('');

    const { loggedUser } = useAppStateContext();

    const handleSearchButton = useCallback(() => {
        doSearch(currentSearchValue)
            .then((result) => { setSearchResult(result) })
            .catch(console.error)
    }, [currentSearchValue]);

    const handleSearchInput = useCallback((event: React.KeyboardEvent<HTMLInputElement>) => {
        //@ts-expect-error
        setCurrentSearchValue(event.target.value);
    }, [setCurrentSearchValue]);

    return (<Box sx={{
        flexGrow: 1,
        width: '100%',
        height: '100%',
    }}>
        <AppBar position="static">
            <Toolbar>
                <IconButton
                    size="large"
                    edge="start"
                    color="inherit"
                    aria-label="menu"
                    sx={{ mr: 2 }}
                >
                    <MenuIcon />
                </IconButton>
                <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                    News
                </Typography>
                <Button color="inherit">{loggedUser?.login}</Button>
            </Toolbar>
        </AppBar>
        <Box
            sx={
                {
                    display: 'flex',
                    justifyContent: 'center',
                    flexDirection: 'column',
                    alignItems: 'center',
                    width: '100%',
                    height: 'calc(100% - 100px)',
                }
            }
        >
            <Paper
                component="form"
                sx={{ p: '2px 4px', display: 'flex', alignItems: 'center', width: 400 }}
            >

                <InputBase
                    sx={{ ml: 1, flex: 1 }}
                    placeholder="Search"
                    inputProps={{ 'aria-label': 'search google maps' }}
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
            {searchResult.length > 0 && <Box sx={{ flex: 1 }}>
                <SearchResult searchResult={searchResult} />
            </Box>}
        </Box>
    </Box>)
}