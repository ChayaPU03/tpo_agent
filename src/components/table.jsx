
import * as React from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { formatLakh } from '../utils/formatter';
import { Box, Typography } from '@mui/material';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

const columns = [
  { field: 'scheme', headerName: 'Scheme', width: 200,  renderCell: (params) => (
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%' }}>
        <Typography sx={{ color: '#007680',textDecoration:'underline' }}>
          {params.value}
        </Typography>
      </Box>
    ),},
  {
    field: 'spendL',
    headerName: 'Spend',
    width: 170,
    valueFormatter: (value) => formatLakh(value),
  },
  {
    field: 'salesL',
    headerName: 'Associated Sales',
    width: 170,
    valueFormatter: (value) => formatLakh(value),
  },
  {
    field: 'mapeL',
    headerName: 'MAPE',
    width: 170,
    valueFormatter: (value) => formatLakh(value),
  },
  {
    field: 'confidenceL',
    headerName: 'Confidence %',
    width: 170,
    renderCell: (params) => (
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%' }}>
        <Typography sx={{ color: '#E7000B' }}>
          {formatLakh(params.value)}
        </Typography>
      </Box>
    ),
  },
];

export default function Table({ rows }) {
  if (!rows || rows.length === 0) {
    return (
      <Box
        sx={{
          height: '260px',
          width: '100%',
          borderRadius: '12px',
          border: '1px solid #CBD5E0',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 2,
          backgroundColor: '#FFFFFF',
        }}
      >
        <Typography variant="h6" sx={{ color: '#62748E', fontWeight: 500 }}>
          No Data Found
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <InfoOutlinedIcon sx={{ color: '#1976d2', fontSize: 20 }} />
          <Typography variant="body2" sx={{ color: '#62748E', textAlign: 'center' }}>
            No schemes match the current filters
          </Typography>
        </Box>
        <Typography variant="caption" sx={{ color: '#90A4AE', textAlign: 'center', maxWidth: '300px' }}>
          Try clearing filters or selecting different criteria
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ height: '260px', width: '100%', borderRadius:'12px', overflow: 'hidden', border: '1px solid #CBD5E0' }}>
      
    <DataGrid
    rows={rows}
    columns={columns}
    hideFooterPagination
    hideFooter
    disableRowSelectionOnClick
    disableColumnMenu     
    sx={{
        // Remove vertical separators
        '& .MuiDataGrid-columnSeparator': { display: 'none' },

        '& .MuiDataGrid-columnHeaderTitleContainer': {
        flex: 1,                     
        justifyContent: 'center',  
        },
        // Center row data
        '& .MuiDataGrid-cell': {
        justifyContent: 'center',
        textAlign: 'center',
        },
        border: 'none',
    }}
    />

    </Box>
  );
}