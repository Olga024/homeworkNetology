import { Box } from "@mui/material";
import { TSearchResult } from "../api/search"
import { DataGrid, GridColDef } from '@mui/x-data-grid';

type TSearchResultProps = {
    searchResult: TSearchResult[];
}

const columns: GridColDef<TSearchResult>[] = [
    {
        field: 'id',
        headerName: 'ID',
        width: 90,
    },
    {
        field: 'name',
        headerName: 'Name',
        width: 150,
    },
    {
        field: 'description',
        headerName: 'Description',
        width: 150,
    },
   
];
export const SearchResult = ({ searchResult }: TSearchResultProps) => {
    return <>
        <Box sx={{ height: 400, width: '100%' }}>
      <DataGrid
        rows={searchResult}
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
    </Box>
    </>
}