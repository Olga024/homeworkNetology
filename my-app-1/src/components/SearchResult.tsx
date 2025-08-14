import { TSearchResultItem, useSearchStateContext } from "../context/SearchState";
import Box from '@mui/material/Box';
import { DataGrid, GridColDef } from '@mui/x-data-grid';

const columns: GridColDef<TSearchResultItem>[] = [
    {
        field: 'id',
        headerName: 'ID',
        width: 90,
    },
    {
        field: 'tradeMark',
        headerName: 'TradeMark',
        width: 150,
        editable: true,
    },
    {
        field: 'vin',
        headerName: 'VIN',
        width: 150,
        editable: true,
    },
    {
        field: 'stateNumber',
        headerName: 'StateNumber',
        width: 110,
        editable: true,
    },
    {
        field: 'owner',
        headerName: 'Owner',
        description: 'This column has a value getter and is not sortable.',
        sortable: false,
        width: 160,
        //valueGetter: (value, row) => `${row.firstName || ''} ${row.lastName || ''}`,
    },
];

export const SearchResult = () => {
    const { searchResult } = useSearchStateContext();

    return <> <Box sx={{ height: 400, width: '100%' }}>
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
    </Box></>
}