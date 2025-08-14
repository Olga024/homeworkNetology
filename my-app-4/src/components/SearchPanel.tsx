import { useAppStateContext } from "../context/AppState";
import FormControl from "@mui/material/FormControl";
import FilledInput from "@mui/material/FilledInput";
import InputAdornment from "@mui/material/InputAdornment";
import { Button } from "@mui/material";
import { useCallback } from "react";
import { useSearchState } from "../context/SearchState";
import { doSearch } from "../api/search";

export const SearchPanel = () => {

    const { searchString, setSearchString, setSearchResults} = useSearchState();

    const handleSearch = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
        // @ts-expect-error
        const value = e.target.value;
        setSearchString(value || '');
    }, [setSearchString])

    const handleButtonClick = useCallback(() => {
        doSearch(searchString)
            .then((result) => { setSearchResults(result) })
            .catch(console.error);
    }, [searchString]);

    return <FormControl
        sx={{
            marginTop: "200px",
        }}
        variant="filled"
        onKeyUp={handleSearch}
    >
        <FilledInput
            id="filled-adornment-amount"
            error={searchString?.length < 1}
            endAdornment={<InputAdornment position="end"><Button
                variant="contained"
                onClick={handleButtonClick}
            >Search</Button></InputAdornment>}
        />
    </FormControl>
}