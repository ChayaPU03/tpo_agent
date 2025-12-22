import React, { useState, useMemo } from "react";
import {
  Drawer,
  Tabs,
  Tab,
  Box,
  IconButton,
  Divider,
  Chip,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Avatar,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import ViewSidebarOutlinedIcon from '@mui/icons-material/ViewSidebarOutlined';
import ExcludeGray from "../assets/ExcludeGray.svg";
/**
 * RightPanelDrawer
 * Reusable slide-out panel with tabs: Workflow Log and Agent Log
 * Props:
 * - open: boolean
 * - onClose: function
 * - stepsLeft: [{ key, label }]
 * - stepsRight: [{ key, label }]
 * - status: { [key]: 'idle'|'running'|'done' }
 * - messages: [{ from: 'user'|'agent', text }]
 * - logsByStep: { [key]: string[] } (optional)
 * - topOffset: number (px) to start panel below header
 * - initialTab: 0|1 (default 0)
 * - onSelectItem?: (key) => void
 */
const RightPanelDrawer = ({
  open,
  onClose,
  stepsLeft = [],
  stepsRight = [],
  _status = {},
  _messages = [],
  logsByStep = {},
  topOffset = 0,
  initialTab = 0,
  onSelectItem,
}) => {
  const [tab, setTab] = useState(initialTab);
  const [selectedAgent, setSelectedAgent] = useState(null);
  // mark optionally provided props as used to satisfy lint when not consumed
  void _status; // future use for status-based chips
  void _messages; // future use for agent log feed

  const allSteps = useMemo(() => {
    const all = [...stepsLeft, ...stepsRight, { key: 'supervisor', label: 'Supervisor Agent' }, { key: 'communication', label: 'Communication Agent' }];
    return all;
  }, [stepsLeft, stepsRight]);

  const handleAgentClick = (key, label) => {
    if (onSelectItem) onSelectItem(key);
    setSelectedAgent({ key, label });
  };

  const handleBack = () => {
    setSelectedAgent(null);
  };

  return (
    <Drawer 
      anchor="right" 
      open={open} 
      onClose={onClose}
      ModalProps={{ keepMounted: true }}
      PaperProps={{ sx: { width: 400, top: topOffset, height: `calc(100% - ${topOffset}px)`, borderTopLeftRadius: 8, zIndex: 2000 } }}
    >
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", p: 2 }}>
        <Tabs value={tab} onChange={(e, v) => setTab(v)} variant="fullWidth" 
            sx={{
                flexGrow: 1, 
                mr: 2,
                border:"1px solid #E2E4E7",
                borderRadius: 2,
                fontSize:14,
                fontWeight:400,
                '& .MuiTab-root': {
                backgroundColor: '#FFFFFF',
                color:'#000000', 
                textTransform: 'none',
                },
                '& .MuiTab-root.Mui-selected': {
                backgroundColor: '#0F5AD2',
                color: '#FFFFFF',
                },
            }}>
          <Tab label="Workflow Log" />
          <Tab label="Agent Log" />
        </Tabs>
        <IconButton onClick={onClose} aria-label="close-panel">
            <ViewSidebarOutlinedIcon/>
        </IconButton>
      </Box>
      <Divider />

      {tab === 0 ? (
        <Box sx={{ p: 2 }}>
          {[...stepsLeft, ...stepsRight].map((it) => {
            const logs = logsByStep[it.key] || ["Agent is reading the data"];
            return (
              <Accordion disableGutters elevation={0} key={it.key} sx={{ mb: 1.5, border: '1px solid #E6E6E6', borderRadius: 2, '&:before': { display: 'none' } }}>
                <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: '#DFE3E4' }} />} 
                                    sx={{ px: 2,
                                         py: 1.5, 
                                         '& .MuiAccordionSummary-content': { display: 'block', my: 0 },
                                         '& .MuiAccordionSummary-expandIconWrapper': {
                                        width: 24,
                                        height: 24,
                                        borderRadius: '50%',
                                        border: '1px solid #DFE3E4',
                                        backgroundColor: '#FFFFFF',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        marginLeft: 'auto',
                                        }}}>
                  <Typography fontSize={14} fontWeight={600} sx={{ mb: 0.5 }}>{it.label}</Typography>
                  {/* <Typography fontSize={13} color="text.secondary" sx={{ borderLeft: '3px solid #E0E0E0', pl: 1.5 }}>{preview}</Typography> */}
                </AccordionSummary>
                <AccordionDetails sx={{ px: 2, pt: 0, pb: 2 }}>
                  {logs.map((line, idx) => (
                    <Box key={idx} sx={{ mb: 1.25 }}>
                      <Typography sx={{fontWeight:400,fontSize:14,color:"#929292", borderLeft: '3px solid #E0E0E0', pl: 1.5 }}>{line}</Typography>
                    </Box>
                  ))}
                </AccordionDetails>
              </Accordion>
            );
          })}
        </Box>
      ) : selectedAgent ? (
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', px: 2, py: 2, }}>
            <IconButton onClick={handleBack} size="small" sx={{ mr: 1 }}>
              <ArrowBackIcon sx={{color:'#0000008A',width: 20, height: 20}} />
            </IconButton>
            <Typography fontSize={14} fontWeight={600}>{selectedAgent.label}</Typography>
          </Box>
          <Box sx={{ p: 2 }}>
            {(logsByStep[selectedAgent.key] || ["Agent is reading the data", "Agent is reading the data", "Agent is reading the data"]).map((line, idx) => (
              <Accordion disableGutters elevation={0} key={idx} sx={{ mb: 1.5, border: '1px solid #E6E6E6', borderRadius: 2, '&:before': { display: 'none' } }}>
                <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: '#DFE3E4' }} />} 
                                    sx={{ px: 2,
                                         py: 1.5, 
                                         '& .MuiAccordionSummary-content': { display: 'block', my: 0 },
                                         '& .MuiAccordionSummary-expandIconWrapper': {
                                        width: 24,
                                        height: 24,
                                        borderRadius: '50%',
                                        border: '1px solid #DFE3E4',
                                        backgroundColor: '#FFFFFF',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        marginLeft: 'auto',
                                        }}}>
                  <Typography sx={{ mb: 0.5,fontSize:14,fontWeight:400,color:'#4C4C4C' }}>{selectedAgent.label}</Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ px: 2, pt: 0, pb: 2 }}>
                  <Typography  sx={{ borderLeft: '3px solid #E0E0E0', pl: 1.5,fontSize:14,fontWeight:400,color:'#929292' }}>{line}</Typography>
                  {/* <Typography fontSize={13} color="text.secondary">More details</Typography> */}
                </AccordionDetails>
              </Accordion>
            ))}
          </Box>
        </Box>
      ) : (
        <Box sx={{ p: 2 }}>
          <List disablePadding>
            {allSteps.map((it) => (
              <ListItem
                key={it.key}
                button
                onClick={() => handleAgentClick(it.key, it.label)}
                sx={{ border: '1px solid #E6E6E6', borderRadius: 2, mb: 1.5, py: 1.5 }}
              >
                <ListItemIcon sx={{ minWidth: 40 }}>
                  <Avatar src={ExcludeGray} sx={{ width: 36, height: 36, background: 'none',filter: 'grayscale(100%) opacity(0.3)'}}>
                    {/* <SmartToyIcon sx={{ fontSize: 18, color: '#9E9E9E' }} /> */}
                  </Avatar>
                </ListItemIcon>
                <ListItemText
                  primary={it.label}
                  primaryTypographyProps={{ fontSize: 14, color: 'text.secondary' }}
                />
              </ListItem>
            ))}
          </List>
        </Box>
      )}
    </Drawer>
  );
};

export default RightPanelDrawer;
