import React from 'react';
import { Box, Card, CardContent, Typography, Avatar, Stack } from '@mui/material';
import NodalDark from '../../assets/NodalDark.svg';
import ExcludeGray from '../../assets/ExcludeGray.svg';
import LoaderCircle from '../../assets/LoaderCircle.svg';

const SupervisorSection = ({ supervisorRef, communicationRef, showCommAgent, supervisorNote }) => {
  return (
    <Box sx={{ 
      display: "flex",
      gap: 3,
      mb: 4,
      alignItems: "center",
      position: "relative",
      zIndex: 2
    }}>
      {/* Left column - Communication Agent */}
      <Box sx={{ flexShrink: 0, display: "flex", justifyContent: "center" }}>
        {showCommAgent && (
          <Card ref={communicationRef} sx={{ border: "1px solid #E0E0E0", borderRadius: 3, bgcolor: "#FFFFFF" }}>
            <CardContent sx={{ display: "flex", alignItems: "center", gap: 2, py: 1.5, px: 2 }}>
              <Avatar src={ExcludeGray} sx={{ width: 40, height: 40 }} />
              <Typography variant="body1" sx={{ fontSize: 16, fontWeight: 400, color: "#6B7897" }}>
                Communication Agent
              </Typography>
            </CardContent>
          </Card>
        )}
      </Box>

      {/* Right section - Supervisor Agent */}
      <Box sx={{ flex: 1, display: "flex", justifyContent: "center" }}>
        <Card ref={supervisorRef} sx={{ border: "2px solid #1976d2", borderRadius: 3, minWidth: 245, boxShadow: 1 }}>
          <CardContent sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 2 }}>
            <Avatar src={NodalDark} sx={{ width: 48, height: 48 }} />
            <Box>
              <Typography variant="body1" fontWeight={600} color="#1677FF">
                SUPERVISOR AGENT
              </Typography>
              {supervisorNote && (
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 0.5 }}>
                  <Avatar src={LoaderCircle} sx={{ width: 18, height: 18, bgcolor: "#E3F2FD", color: "#1677FF" }} />
                  <Typography variant="caption" sx={{ color: "#62748E", fontSize: 14, fontWeight: 400 }}>
                    {supervisorNote}
                  </Typography>
                </Stack>
              )}
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
};

export default SupervisorSection;
