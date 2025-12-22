
// src/pages/BottomBanner.jsx
import React from 'react';
import { Card, CardContent, Avatar, Typography, Box, Chip } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import HistoryIcon from '@mui/icons-material/History';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

const iconForType = (type) => {
  switch (type) {
    case 'send':
      return <SendIcon />;
    case 'transfer':
      return <SwapHorizIcon />;
    case 'history':
      return <HistoryIcon />;
    case 'info':
    default:
      return <InfoOutlinedIcon />;
  }
};

const bannerStyles = (type) => {
  switch (type) {
    case 'send':
      return {
        border: '1px solid #1976d2',
        bgcolor: '#E3F2FD',
        iconColor: '#1976d2',
        animate: 'pulse 1.8s ease-in-out infinite',
      };
    case 'transfer':
      return {
        border: '1px solid #1976d2',
        bgcolor: '#FFFFFF',
        iconColor: '#1976d2',
        animate: 'pulseBorder 1.8s ease-in-out infinite',
      };
    case 'history':
      return {
        border: '1px solid #1976d2',
        bgcolor: '#FFFFFF',
        iconColor: '#1976d2',
        animate: 'fadeIn 300ms ease',
      };
    case 'info':
    default:
      return {
        border: '1px solid #E0E0E0',
        bgcolor: '#FFFFFF',
        iconColor: '#1976d2',
        animate: undefined,
      };
  }
};

const BottomBanner = ({ banner, iterationCount, fallback }) => {
  const data =
    banner ||
    fallback || {
      title: 'Agentic system requires human intervention to validate the input.',
      subtitle: 'Validation Agent',
      type: 'info',
    };

  const styles = bannerStyles(data.type);

  return (
    <Card
      sx={{
        border: styles.border,
        borderRadius: 2,
        bgcolor: styles.bgcolor,
        maxWidth: 560,
        animation: styles.animate,
        '@keyframes pulse': {
          '0%': { boxShadow: '0 0 0 0 rgba(22, 119, 255, 0.35)' },
          '50%': { boxShadow: '0 0 0 6px rgba(22, 119, 255, 0.0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(22, 119, 255, 0.0)' },
        },
        '@keyframes pulseBorder': {
          '0%': { borderColor: '#1976d2' },
          '50%': { borderColor: '#53a7ff' },
          '100%': { borderColor: '#1976d2' },
        },
        '@keyframes fadeIn': {
          '0%': { opacity: 0, transform: 'translateY(8px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      }}
    >
      <CardContent sx={{ display: 'flex', gap: 2, alignItems: 'center', py: 1.25 }}>
        <Avatar sx={{ background: 'none', color: styles.iconColor }}>{iconForType(data.type)}</Avatar>
        <Box sx={{ textAlign: 'left', flex: 1, minWidth: 0 }}>
          <Typography fontSize={14} color="#000F24" fontWeight={600} noWrap>
            {data.title}
          </Typography>
          <Typography fontSize={12} color="#5E7799" fontWeight={400} noWrap>
            {data.subtitle}
          </Typography>
        </Box>

        {data.type === 'history' && typeof iterationCount === 'number' && (
          <Chip
            size="small"
            label={`Iterations: ${iterationCount}`}
            sx={{ bgcolor: '#E3F2FD', color: '#1976d2', border: '1px solid #1976d2', fontSize: 11 }}
          />
        )}
      </CardContent>
    </Card>
  );
};

export default BottomBanner;
