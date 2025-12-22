
import {
  ResponsiveContainer, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, Bar,
} from 'recharts';
import { Box, Typography } from '@mui/material';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

export default function ContactRateChart({ data }) {
  if (!data || data.length === 0) {
    return (
      <Box
        sx={{
          height: 260,
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 2,
        }}
      >
        <Typography variant="h6" sx={{ color: '#62748E', fontWeight: 500 }}>
          No Data Found
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <InfoOutlinedIcon sx={{ color: '#1976d2', fontSize: 20 }} />
          <Typography variant="body2" sx={{ color: '#62748E', textAlign: 'center' }}>
            Try adjusting your filters to see more data
          </Typography>
        </Box>
        <Typography variant="caption" sx={{ color: '#90A4AE', textAlign: 'center', maxWidth: '300px' }}>
          Suggestion: Clear filters or select different Channel, Product, or State
        </Typography>
      </Box>
    );
  }

  return (
    <div style={{ height: 260, width: '100%' }}>
      <ResponsiveContainer>
        <BarChart data={data} margin={{ top: 16, right: 16, bottom: 8, left: 8 }} barGap={-9} >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" 
            tick={{ fontSize: 12, fontWeight: 400 }}
            tickMargin={1}
           />
          <YAxis label={{ value: 'Contact Rate %', angle: -90, position: 'insideCenter',style: { fontSize: 12, fontWeight: 400 }}} domain={[0, 8]} 
            tick={{ fontSize: 12, fontWeight: 400 }}
            tickMargin={10}/>
          {/* <Tooltip /> */}
          {/* <Legend /> */}
          <Bar dataKey="contactA" name="Channel A" fill="#26c6da"  radius={[6, 6, 6, 6]} />
          <Bar dataKey="contactB" name="Channel B" fill="#00838f" radius={[6, 6, 6, 6]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
