import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import { Snackbar, Alert, LinearProgress, Box } from "@mui/material";

const SnackbarContext = createContext();

export const SnackbarProvider = ({ children }) => {
  const AUTO_HIDE_DURATION = 3000; // 3 seconds
  const [snackbars, setSnackbars] = useState([]); // array of snackbar objects

  const showSnackbar = useCallback((message, severity = "info") => {
    const id = Date.now() + Math.random(); // unique id
    setSnackbars((prev) => [...prev, { id, message, severity, progress: 100 }]);
  }, []);

  const handleClose = (id) => {
    setSnackbars((prev) => prev.filter((snack) => snack.id !== id));
  };

  // Each snackbar has its own interval
  useEffect(() => {
    snackbars.forEach((snack) => {
      if (!snack.timerStarted) {
        const start = Date.now();
        const interval = setInterval(() => {
          const elapsed = Date.now() - start;
          const percent = Math.max(0, 100 - (elapsed / AUTO_HIDE_DURATION) * 100);
          setSnackbars((prev) =>
            prev.map((s) =>
              s.id === snack.id ? { ...s, progress: percent } : s
            )
          );
          if (elapsed >= AUTO_HIDE_DURATION) {
            clearInterval(interval);
            handleClose(snack.id);
          }
        }, 50);

        // mark that timer has started
        setSnackbars((prev) =>
          prev.map((s) => (s.id === snack.id ? { ...s, timerStarted: true } : s))
        );
      }
    });
  }, [snackbars]);

  const severityColorMap = {
    success: "success.main",
    error: "error.main",
    warning: "warning.main",
    info: "info.main",
  };

  return (
    <SnackbarContext.Provider value={{ showSnackbar }}>
      {children}
      {snackbars.map((snack, index) => (
        <Snackbar
          key={snack.id}
          open
          anchorOrigin={{ vertical: "top", horizontal: "right" }}
          sx={{ mt: `${index * 70}px` }} // stack vertically
        >
          <Box sx={{ width: 300, display: "flex", flexDirection: "column" }}>
            <Alert
              severity={snack.severity}
              onClose={() => handleClose(snack.id)}
              sx={{ width: "100%", display: "flex", flexDirection: "row", px: 2 }}
            >
              {snack.message}
            </Alert>
            <LinearProgress
              variant="determinate"
              value={snack.progress}
              sx={{
                height: 3,
                width: "100%",
                bgcolor: "transparent",
                "& .MuiLinearProgress-bar": {
                  bgcolor: severityColorMap[snack.severity] || "primary.main",
                },
              }}
            />
          </Box>
        </Snackbar>
      ))}
    </SnackbarContext.Provider>
  );
};

export const useSnackbar = () => useContext(SnackbarContext);


