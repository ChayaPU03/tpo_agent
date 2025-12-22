import React from "react";
import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  Select,
  MenuItem,
  FormControl,
  InputAdornment,
  OutlinedInput
} from "@mui/material";
import deloitteLogo from "../assets/loginDLogo.svg";
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';

export default function Header({
  userRole,
  setUserRole,
  logo = deloitteLogo,
  title = "TPO Agent",
  roleOptions = [
    { value: "Sales Rep", label: "Sales Rep" },
    { value: "manager", label: "Sales Manager" },
  ],
  onRoleChange = setUserRole,
  bgColor = "#000000",
  borderColor = "#2A2A2A",
}) {
  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor: bgColor,
        borderBottom: `1px solid ${borderColor}`,
      }}
    >
      <Toolbar
        sx={{
        //   maxWidth: "1280px",
          width: "100%",
          mx: "auto",
          px: { xs: 1.5, md: 2 },
          py: { xs: 1, md: 1.5 },
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        {/* Logo & Title */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: { xs: 1, md: 1.5 },
            minWidth: 0,
          }}
        >
          <Box
            component="img"
            src={logo}
            alt="Logo"
            sx={{
              height: { xs: 20, md: 54 },
              width: "auto",
              flexShrink: 0,
            }}
          />
          <Typography
            variant="body2"
            sx={{
              color: "#FFFFFF",
              fontSize: { xs: "14px", md: "15px" },
              fontWeight: 500,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {title}
          </Typography>
        </Box>

        {/* Role Selector */}
        <FormControl size="small">
          <Select
            value={userRole}
            onChange={(e) => onRoleChange(e.target.value)}      
            input={
                <OutlinedInput
                    startAdornment={
                    <InputAdornment position="start">
                        <PersonOutlineOutlinedIcon  sx={{
                        color: "#FFFFFF",
                    }}/>
                    </InputAdornment>
                    }
                   
                />
            }

            sx={{
              height: { xs: 32, md: 36 },
              backgroundColor: "#1A1A1A",
              color: "#FFFFFF",
              fontSize: "14px",
              borderRadius: "4px",
              minWidth: 140,
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "#2A2A2A",
              },
              "&:hover .MuiOutlinedInput-notchedOutline": {
                borderColor: "#3A3A3A",
              },
              "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                borderColor: "#3A3A3A",
              },
              "& .MuiSelect-icon": {
                color: "#c6cad1ff",
              },
            }}
          >
            {roleOptions.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Toolbar>
    </AppBar>
  );
}