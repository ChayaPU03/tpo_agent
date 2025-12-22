import React from 'react';
import { Box, Card, CardContent, Typography, Avatar } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const BORDER_STYLE = "1px solid #E6E6E6";

const BottomBannerCard = ({ bottomBanner }) => {
  if (!bottomBanner) {
    return (
      <Card sx={{ border: BORDER_STYLE, bgcolor: "#fff", borderRadius: 2, maxWidth: 560 }}>
        <CardContent sx={{ display: "flex", gap: 2, alignItems: "center" }}>
          <Avatar sx={{ background:"none" ,color: "#1976d2" }}>
            <CheckCircleIcon />
          </Avatar>
          <Box sx={{ textAlign: "left" }}>
            <Typography fontSize={14} color="#000F24" fontWeight={600}>
              Agentic system requires Human Intervention to validate and.
            </Typography>
            <Typography fontSize={12} color="#5E7799" fontWeight={400}>
              Validation Agent
            </Typography>
          </Box>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card sx={{ 
      border: "1px solid #1976d2", 
      borderRadius: 2, 
      maxWidth: 560, 
      bgcolor: bottomBanner.type === "send" ? "#E3F2FD" : "#FFFFFF" 
    }}>
      <CardContent sx={{ display: "flex", gap: 2, alignItems: "center" }}>
        <Avatar sx={{ background:"none" , color: "#1976d2" }}>
          <CheckCircleIcon />
        </Avatar>
        <Box sx={{ textAlign: "left" }}>
          <Typography fontSize={14} color="#000F24" fontWeight={600}>
            {bottomBanner.title}
          </Typography>
          <Typography fontSize={12} color="#5E7799" fontWeight={400}>
            {bottomBanner.subtitle}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

export default BottomBannerCard;
