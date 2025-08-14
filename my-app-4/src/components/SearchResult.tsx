import Box from "@mui/material/Box"
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { TSearchResultItem, useSearchState } from "../context/SearchState";

const columns: GridColDef<TSearchResultItem>[] = [
    {
        field: 'id',
        headerName: 'ID',
        width: 90
    },
    {
        field: 'gosNomer',
        headerName: 'Gos Nomer',
        width: 150,
    },
    {
        field: 'vin',
        headerName: 'VIN',
        width: 150,
    },
];

const _rows: TSearchResultItem[] = []



export const SearchResult = () => {
    const {searchResults} = useSearchState();
    return <><Box sx={{ height: 400, width: '100%' }}>
        <DataGrid
            rows={searchResults}
            columns={columns}
            initialState={{
                pagination: {
                    paginationModel: {
                        pageSize: 5,
                    },
                },
            }}
            pageSizeOptions={[5]}
            checkboxSelection
            disableRowSelectionOnClick
        />
    </Box></>
}