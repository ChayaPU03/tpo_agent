import React from "react";
import { Box, Paper, Typography, Stack } from "@mui/material";
import dataIcon from "../assets/Frame2.svg";
import Exclude from "../assets/Exclude.svg";

// 🔹 Reusable status box
const StatusBox = ({ label, active = false, badge }) => {
  return (
    <Box
      sx={{
        position: "relative",
        width: 92,
        height: 85,
        borderRadius: "10px",
        border: "1px solid",
        borderColor: active ? "#1976d2" : "#E0E0E0",
        bgcolor: active ? "#E3F2FD" : "#F5F5F5",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "12px",
        px: "8px",
        py: "10px",
      }}
    >
      <Box
        component="img"
        src={Exclude}
        alt={label}
        sx={{
          width: 20,
          height: 20,
          filter: active
            ? "none"
            : "grayscale(100%) opacity(0.5)",
        }}
      />

      <Typography
        fontSize={10}
        fontWeight={600}
        color={active ? "#1976d2" : "#9E9E9E"}
        textAlign="center"
      >
        {label}
      </Typography>

      {badge !== undefined && (
        <Box
          sx={{
            position: "absolute",
            left: 6,
            top: 6,
            minWidth: 18,
            height: 18,
            borderRadius: "10px",
            bgcolor: "#EF5350",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 10,
            fontWeight: 700,
            px: 0.5,
          }}
        >
          {badge}
        </Box>
      )}
    </Box>
  );
};

const Resources = ({
  simulationActive = false,
  attributionActive = false,
  iterationCount,
}) => {
  return (
    <Paper
      elevation={0}
      sx={{
        width: 161,
        height: 590,
        borderRadius: "16px",
        border: "1px solid #E0E0E0",
        // bgcolor: "#F5F5F5",
        // p: 1.5,
        display: "flex",
        flexDirection: "column",
        
      }}
    >
      {/* Header */}
      <Box sx={{ bgcolor: "#000000", borderTopLeftRadius:"16px", borderTopRightRadius:"16px",
            
            overflow:"visible"}}>
        <Typography
          sx={{
            textAlign: "center",
            fontWeight: 600,
            fontSize: 14,
            color: "#fff",
            // bgcolor: "#1976d2",
            py:1.5,
            
            // mb: 2,
          }}
        >
          Resources
        </Typography>
        </Box>
        <Box sx={{ height: 1, bgcolor: "#DEE0E3", width: "100%" }} >
        <Stack spacing={3} alignItems="center" sx={{ mt: 9, mb: 5, flexGrow: 1, justifyContent: "space-between" }}>
          {/* Historical Data */}
          <Box
            sx={{
              // border: "2px solid #1976d2",
              borderRadius: 2,
              bgcolor: "#fff",
              p: 1,
              textAlign: "center",
            }}
          >
            <Box
              component="img"
              src={dataIcon}
              alt="Historical Data"
              sx={{ width: 90, height: 28, mb: 0.5 }}
            />
            <Typography fontSize={11} fontWeight={700}>
              HISTORICAL
            </Typography>
            <Typography fontSize={11} fontWeight={700}>
              DATA
            </Typography>
          </Box>

          {/* AI / ML MODEL */}
          <Box
            sx={{
              width: 110,
              height: 279,
              borderRadius: "15px",
              border: "1px solid #E0E0E0",
              bgcolor: "#FFFFFF",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              pt: "20px",
              pr: "32px",
              pb: "10px",
              pl: "32px",
              alignSelf: "center",
            }}
          >
            <Typography
              fontSize={11}
              fontWeight={700}
              textAlign="center"
            >
              AI / ML MODEL
            </Typography>

            <Stack spacing={2} alignItems="center">
              <StatusBox
                label="Simulation"
                active={simulationActive}
                badge={iterationCount}
              />
              <StatusBox
                label="Attribution"
                active={attributionActive}
              />
            </Stack>
          </Box>
        </Stack>
        </Box>
    </Paper>
  );
};

export default Resources;
