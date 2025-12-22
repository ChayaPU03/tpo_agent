import React from 'react';
import { Box, Card, CardContent, Typography, Avatar, Stack } from '@mui/material';
import Exclude from '../../assets/Exclude.svg';
import BottomBannerCard from './BottomBannerCard';
import AgentRow from './AgentRow';

const BORDER_STYLE = "1px solid #E6E6E6";

const InsightSchemeTable = ({
  insightHeaderRef,
  validationRef,
  queryRef,
  status,
  activeTab,
  isInsightRunning,
  stepsRight,
  bottomBanner,
  LoaderCircle,
  ExcludeGray
}) => {
  return (
    <Box sx={{ flex: 1, border: BORDER_STYLE, borderRadius: 2, overflow: "hidden", bgcolor: "#fff", position: "relative", zIndex: 2 }}>
      {/* Table Header */}
      <Box sx={{ display: "flex", borderBottom: BORDER_STYLE, position: "relative" }}>
        <Box ref={insightHeaderRef} sx={{
          flex: 1, p: 1.5,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 1,
          textAlign: "center",
          bgcolor: isInsightRunning ? "#E3F2FD" : "transparent",
        }}>
          <Avatar 
            src={isInsightRunning ? LoaderCircle : ExcludeGray} 
            sx={{ 
              width: 40, 
              height: 40,
              bgcolor: isInsightRunning ? "#1976d2" : "transparent",
              animation: isInsightRunning ? 'spin 1s linear infinite' : 'none',
              '@keyframes spin': {
                '0%': { transform: 'rotate(0deg)' },
                '100%': { transform: 'rotate(360deg)' }
              }
            }}
          />
          <Typography 
            fontSize={14} 
            fontWeight={600} 
            sx={{
              color: "#fff",
              bgcolor: isInsightRunning ? "#1976d2" : "transparent",
              px: isInsightRunning ? 2 : 0,
              py: isInsightRunning ? 0.5 : 0,
              borderRadius: isInsightRunning ? 1 : 0,
            }}
          >
            {isInsightRunning ? "Insight Generation" : <span style={{ color: activeTab === "insight" ? "#1976d2" : "#8693A5" }}>Insight Generation</span>}
          </Typography>
        </Box>
        <Box sx={{
          flex: 1, p: 1.5,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 1,
          textAlign: "center",
        }}>
          <Avatar src={ExcludeGray} sx={{ width: 40, height: 40 }} />
          <Typography fontSize={14} fontWeight={600} color={isInsightRunning ? "#9E9E9E" : activeTab === "scheme" ? "#1976d2" : "#8693A5"}>
            Scheme Recommendation
          </Typography>
        </Box>
      </Box>

      {/* Table Body */}
      <Box sx={{ display: "flex", position: "relative" }}>
        {/* LEFT COLUMN - Insight Generation */}
        <Box sx={{ flex: 1, p: 2, display: "flex", flexDirection:"column", alignItems: "center", justifyContent: "center", gap: 16, textAlign: "center" }}>
          <Stack spacing={2}>
            {/* Validation */}
            <Card ref={validationRef} sx={{ 
              border: status.validation === "running" ? "2px dashed #1976d2" : 
                     status.validation === "done" ? "2px solid #1976d2" : 
                     "1px solid #E0E0E0", 
              borderRadius: 2 
            }}>
              <CardContent sx={{ display: "flex", alignItems: "center", py: 1.5 }}>
                <Avatar sx={{ mr: 2, background:"none" }}>
                  <Box component="img" src={Exclude} alt="Validation" sx={{ width: 18, height: 18 }} />
                </Avatar>
                <Typography fontWeight={400} fontSize={16} color={status.validation === "running" ? "#1976d2" : "inherit"}>
                  Validation
                </Typography>
              </CardContent>
            </Card>

            {/* Query Processing */}
            <Card ref={queryRef} sx={{ 
              border: status.query === "running" ? "2px dashed #1976d2" : 
                     status.query === "done" ? "2px solid #1976d2" : 
                     "1px solid #E0E0E0", 
              borderRadius: 2 
            }}>
              <CardContent sx={{ display: "flex", alignItems: "center", py: 1.5 }}>
                <Avatar sx={{ mr: 2, background:"none" }}>
                  <Box component="img" src={Exclude} alt="Query Processing" sx={{ width: 18, height: 18 }} />
                </Avatar>
                <Typography fontWeight={400} fontSize={16} color={status.query === "running" ? "#1976d2" : "inherit"}>
                  Query Processing
                </Typography>
              </CardContent>
            </Card>
          </Stack>

          {/* Bottom Banner */}
          <Box sx={{ display: "flex", justifyContent: "center" }}>
            <BottomBannerCard bottomBanner={bottomBanner} />
          </Box>
        </Box>

        {/* Vertical divider */}
        <Box sx={{ width: "1px", bgcolor: "#E0E0E0", height: "525px" }} />

        {/* RIGHT COLUMN - Scheme Recommendation */}
        <Box sx={{ 
          flex: 1, 
          p: 2, 
          ...(isInsightRunning ? { opacity: 0.6, filter: "grayscale(100%)", pointerEvents: "none" } : {}) 
        }}>
          <Stack spacing={2}>
            {stepsRight.map((s) => (
              <AgentRow key={s.key} icon={s.icon} label={s.label} state={status[s.key]} />
            ))}
          </Stack>
        </Box>
      </Box>
    </Box>
  );
};

export default InsightSchemeTable;
