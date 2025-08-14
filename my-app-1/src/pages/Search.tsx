import { Paper } from "@mui/material"
import { SearchAppBar } from "../components/SearchAppBar";
import { SearchResult } from "../components/SearchResult";
import { SearchStateProvider } from "../context/SearchState";



export const Search = () => {
  return <Paper sx={{ width: '100%' }}>
    <SearchStateProvider value={{}}>
      <SearchAppBar />
      <SearchResult />
    </SearchStateProvider>
  </Paper>

}