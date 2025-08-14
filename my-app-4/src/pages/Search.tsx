import { Box } from "@mui/material"
import { SearchPanel } from "../components/SearchPanel"
import { CustomAppBar } from "../components/CustomAppBar"
import { SearchStateProvider } from "../context/SearchState"
import { SearchResult } from "../components/SearchResult"

export const Search = () => {
    return <Box sx={{
        flexGrow: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
    }}>
        <SearchStateProvider value={{}}>
            <CustomAppBar />
            <SearchPanel />
            <SearchResult/>
        </SearchStateProvider>
    </Box>
}