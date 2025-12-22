import React from 'react';
import { Box, Card, CardContent, Typography, Avatar } from '@mui/material';
import ExcludeGray from '../../assets/ExcludeGray.svg';

const AgentRow = ({ icon, label, state = "idle" }) => (
  <Card sx={{ 
    border: state === "done" ? "2px solid #1976d2" : "1px solid #E0E0E0", 
    borderRadius: 2, 
    bgcolor: state === "running" ? "#E3F2FD" : "#FAFAFA" 
  }}>
    <CardContent sx={{ display: "flex", alignItems: "center", py: 1.5 }}>
      <Avatar 
        src={ExcludeGray} 
        sx={{ 
          bgcolor: state === "running" ? "#1976d2" : "#F5F5F5", 
          color: state === "running" ? "#fff" : "#9E9E9E", 
          mr: 2 
        }}
      />
      <Typography variant="body2" fontSize={16} color="text.secondary">
        {label}
      </Typography>
    </CardContent>
  </Card>
);

export default AgentRow;
