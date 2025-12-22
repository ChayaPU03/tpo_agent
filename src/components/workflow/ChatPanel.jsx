import React from 'react';
import { Box, Paper, Typography, TextField, IconButton, Avatar, InputAdornment } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import FullscreenIcon from '@mui/icons-material/Fullscreen';
import FullscreenExitIcon from '@mui/icons-material/FullscreenExit';
import Nodal from '../../assets/NodalEmail.svg';
import frame from '../../assets/Frame1.svg';

const BORDER_STYLE = "1px solid #E6E6E6";

const ChatPanel = ({
  messages,
  simulationInput,
  setSimulationInput,
  handleSend,
  isChatMaximized,
  setIsChatMaximized,
  initialHelper,
}) => {
  return (
    <Box sx={{
      width: 600,
      bgcolor: "white",
      borderRight: "1px solid #e0e0e0",
      display: "flex",
      flexDirection: "column",
      mt: isChatMaximized ? '56px' : 0
    }}>
      {/* Run a Simulation Box */}
      <Box sx={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", mb: 2.5, borderBottom: BORDER_STYLE, p: 2, background: "#F8FAFC" }} >
        <Box sx={{ flex: 1 }}>
          <Typography sx={{ fontWeight: 400, fontSize: 16, mb: 0.5, color: "#0F172B" }}>Run a Simulation</Typography>
          <Typography variant="body2" sx={{ fontWeight: 400, fontSize: 14, color: "#62748E" }}>Use chatbot to generate an estimation</Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <IconButton size="small">
            <Avatar
              src={Nodal}
              sx={{ width: 40, height: 40, bgcolor: "transparent" }}
            />
          </IconButton>
          <IconButton
            aria-label={isChatMaximized ? 'Minimize' : 'Maximize'}
            onClick={() => setIsChatMaximized((v) => !v)}
            sx={{ color: '#62748E' }}
          >
            {isChatMaximized ? <FullscreenExitIcon /> : <FullscreenIcon />}
          </IconButton>
        </Box>
      </Box>

      {/* Helper Text with icon */}
      <Box sx={{ p: 2.5, pt: 0 }}>
        <Box sx={{ mb: 2 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
            <Avatar src={frame} sx={{ width: 50, height: 25, overflow: "visible" }} />
          </Box>
          <Typography variant="body" sx={{ fontWeight: 400, fontSize: 14 }}>
            {initialHelper}
          </Typography>
        </Box>

        {/* Criteria Pills */}
        <Box sx={{ display: "flex", gap: 1.5, mb: 3 }}>
          <Box sx={{
            px: 3,
            py: 1.5,
            bgcolor: "#ffffff",
            borderRadius: "24px",
            border: "1px solid #e0e0e0"
          }}>
            <Typography variant="body2" color="text.secondary" fontWeight={500}>Criteria 1</Typography>
          </Box>
          <Box sx={{
            px: 3,
            py: 1.5,
            bgcolor: "#ffffff",
            borderRadius: "24px",
            border: "1px solid #e0e0e0"
          }}>
            <Typography variant="body2" color="text.secondary" fontWeight={500}>Criteria 2</Typography>
          </Box>
        </Box>
      </Box>

      {/* Messages Display */}
      <Box sx={{ flex: 1, px: 2.5, pt: 0, overflowY: 'auto' }}>
        {messages.length > 0 && (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pb: 2 }}>
            {messages.map((m, idx) => (
              <Box key={idx} sx={{ display: 'flex', justifyContent: m.from === 'user' ? 'flex-end' : 'flex-start' }}>
                <Box sx={{ p: 2, border: '1px solid #E6E6E6', borderRadius: 1, bgcolor: m.from === 'user' ? '#E2E8F0' : '#FAFAFA', maxWidth: '75%',overflowWrap: 'break-word' }}>
                  <Typography fontSize={14}>{m.text}</Typography>
                </Box>
              </Box>
            ))}
          </Box>
        )}
      </Box>

      {/* Input Box */}
      <Box sx={{ mt: "auto", px: 2.5, pb: 2 }}>
        <TextField
          fullWidth
          placeholder="Type your simulation here"
          value={simulationInput}
          onChange={(e) => setSimulationInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") { handleSend(); } }}
          sx={{ "& .MuiOutlinedInput-root": { borderRadius: 2 } }}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton color="primary" edge="end" onClick={handleSend}>
                  <SendIcon />
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
      </Box>
    </Box>
  );
};

export default ChatPanel;