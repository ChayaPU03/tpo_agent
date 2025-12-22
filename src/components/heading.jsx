import React from 'react'
import { Box, Typography } from "@mui/material";
import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined';
export default function Heading({label}) {
  
 return (
    <Box display="flex" alignItems="center" gap={1.5}>
      <DashboardOutlinedIcon sx={{ color: "#1677FF", fontSize: 30 }} />
      <Typography
        variant="subtitle1"        
        sx={{
          color: "#1F1F1F",
          fontWeight: 700,
          fontSize: "18px",        
          lineHeight: 1.25, 
        }}
      >
        {label}
      </Typography>
    </Box>
  );

};


