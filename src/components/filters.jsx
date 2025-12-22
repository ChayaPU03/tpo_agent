
import React from 'react';
import {
  Box,
  FormControl,
  Select,
  MenuItem,
  InputAdornment,
  OutlinedInput,
} from '@mui/material';
import FeedOutlinedIcon from '@mui/icons-material/FeedOutlined';

function FilterSelect({ label, value, options, onChange, minWidth = 160 }) {
  return (
    <FormControl size="small" sx={{ minWidth }}>
      <Select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        displayEmpty
        // show the label as placeholder inside the pill when empty
        renderValue={(selected) => {
          if (selected === '') return label;
          return selected;
        }}
        input={
          <OutlinedInput
            startAdornment={
              <InputAdornment position="start" sx={{ ml: 0.5 }}>
                <FeedOutlinedIcon sx={{ fontSize: 20, color: 'text.secondary' }} />
              </InputAdornment>
            }
          />
        }
        sx={{
          '& .MuiOutlinedInput-root': {
            borderRadius: '12px',
            backgroundColor: '#fff',
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: '#CBD5E0',
            },
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: '#A0AEC0',
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: '#A0AEC0',
            },
            '& .MuiSelect-select': {
              pl: 1,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            },
          },
          '& .MuiSvgIcon-root': {
            color: 'text.secondary',
          },
        }}
      >
        {/* <MenuItem value="">All</MenuItem> */}
        {options.map((opt) => (
          <MenuItem key={opt} value={opt}>
            {opt}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}

export default function Filters({
  channel,
  product,
  state,
  onChange,
  channels,
  products,
  states,
}) {
  return (
    <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
      <FilterSelect
        label="Channel"
        value={channel}
        options={channels}
        onChange={(v) => onChange({ channel: v })}
      />
      <FilterSelect
        label="Product"
        value={product}
        options={products}
        onChange={(v) => onChange({ product: v })}
      />
      <FilterSelect
        label="State"
        value={state}
        options={states}
        onChange={(v) => onChange({ state: v })}
      />
    </Box>
  );
}
