import React, { useState } from 'react';
import { Link as RouterLink } from "react-router-dom";
import { AppBar, Toolbar, Box, Typography, IconButton } from "@mui/material";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import LightModeIcon from "@mui/icons-material/LightMode";
import useThemeStore from "../../store/useThemeStore";

export default function AuthNavbar() {
  const { mode, toggleTheme } = useThemeStore();

  return (
    <Box component="header">
      <AppBar elevation={0} position="static" sx={{ backgroundColor: "background.default" }} >
        <Toolbar sx={{ gap: 2, minHeight: { xs: 56, md: 72 }, px: { xs: 2, md: 4 }, justifyContent: 'space-between', }} >
          <Box component={RouterLink} to='/' sx={{ display: "flex", gap: { xs: 1, md: 3, lg: 5 }, alignItems: "center", minWidth: 0, textDecoration: 'none' }}>
            <Typography variant="h5" sx={{ fontWeight: 800, letterSpacing: 0.5, color: "primary.dark", fontSize: { xs: '1.2rem', md: '1.5rem' }, whiteSpace: 'nowrap', }} > KASHOP </Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: "center", gap: { xs: 0.5, sm: 1.5 }, flexShrink: 0 }}>
            <IconButton onClick={toggleTheme} size="small" aria-label="toggle theme" sx={{ color: "text.primary" }}>
              {mode === 'dark'
                ? <DarkModeOutlinedIcon fontSize="small" />
                : <LightModeIcon fontSize="small" />}
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>
    </Box>
  );
}