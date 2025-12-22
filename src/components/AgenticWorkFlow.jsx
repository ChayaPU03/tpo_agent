import React, { useRef, useState, useMemo } from "react";
import { Box, Typography, IconButton, Avatar, Card, CardContent, Stack } from "@mui/material";
import ViewSidebarOutlinedIcon from '@mui/icons-material/ViewSidebarOutlined';
import FullscreenExitIcon from '@mui/icons-material/FullscreenExit';
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import TranslateIcon from "@mui/icons-material/Translate";
import SecurityIcon from "@mui/icons-material/Security";
import HistoryIcon from "@mui/icons-material/History";
import BuildIcon from "@mui/icons-material/Build";
import SummarizeIcon from "@mui/icons-material/Summarize";

import useAgentSocket from "../hooks/useAgentSocket";
import Vector from "../assets/Vector1.svg";
import Exclude from "../assets/Exclude.svg";
import Resources from "./Resources";
import ExcludeGray from "../assets/ExcludeGray.svg";
import LoaderCircle from "../assets/LoaderCircle.svg";
import RightPanelDrawer from "./RightPanelDrawer";
import LineConnector from "./LineConnector";

// New modular components
import ChatPanel from "./workflow/ChatPanel";
import SupervisorSection from "./workflow/SupervisorSection";
import InsightSchemeTable from "./workflow/InsightSchemeTable";
import AgentRow from "./workflow/AgentRow";

const BORDER_STYLE = "1px solid #E6E6E6";

/**
 * Reusable Agentic Workflow (Chatbot Section)
 * - Matches screenshot layout (excluding chart/table)
 * - Uses mock agent flow for now; socket integration later via props
 */
const AgenticWorkflow = ({
  title = "Agentic Workflow",
  caption = "Awaiting Requirement",
  onSend,
  mockEnabled = true,
  socketEnabled = false,
  socketUrl,
  stepsRight = [
    { key: "scenario", label: "Scenario Builder", icon: <BuildIcon /> },
    { key: "translation", label: "Business Translation", icon: <TranslateIcon /> },
    { key: "history", label: "Historical Scheme Check", icon: <HistoryIcon /> },
    { key: "guardrail", label: "Business Guardrail & Validation", icon: <SecurityIcon /> },
    { key: "summarizer", label: "Summarizer and Recommender", icon: <SummarizeIcon /> },
  ],
  initialHelper = "Hi! Please enter details for a simulated estimation",
  onRunStart,
  onRunComplete,
}) => {
  const [simulationInput, setSimulationInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [status, setStatus] = useState({
    supervisor: "idle", // idle | running | done
    validation: "idle",
    query: "idle",
    scenario: "idle",
    translation: "idle",
    history: "idle",
    guardrail: "idle",
    summarizer: "idle",
  });
  const [supervisorNote, setSupervisorNote] = useState("");
  const [headerCaption, setHeaderCaption] = useState(caption);
  const [iterationCount, setIterationCount] = useState(undefined);
  const [showCommAgent, setShowCommAgent] = useState(false);
  const [links, setLinks] = useState({
    supToInsight: false,
    insightToValidation: false,
    insightToQuery: false,
    aiToQuery: false,
    supToComms: false,
    validationToQuery: false,
  });
  const [activeTab, setActiveTab] = useState("insight"); // insight | scheme
  const [overlay, setOverlay] = useState({ sendToComms: false, chatCard: false });
  const [bottomBanner, setBottomBanner] = useState(null);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const runningRef = useRef(false);
  const isInsightRunning = status.validation === "running" || status.query === "running";

  // Refs for LineConnector
  const svgRef = useRef(null);
  const supervisorRef = useRef(null);
  const communicationRef = useRef(null);
  const insightHeaderRef = useRef(null);
  const validationRef = useRef(null);
  const queryRef = useRef(null);

  // Toggle connectors rendering (set false to hide all lines)
  const SHOW_CONNECTORS = true;

  // Maximize chat panel state
  const [isChatMaximized, setIsChatMaximized] = useState(false);

  // Socket integration: if enabled and url provided, mirror events to UI
  const socket = socketEnabled && socketUrl
    ? useAgentSocket(socketUrl, (evt) => {
      // Expected event shape: { type, payload }
      switch (evt.type) {
        case "status:update": {
          const { key, state } = evt.payload || {};
          if (key && state) setStatus((s) => ({ ...s, [key]: state }));
          break;
        }
        case "overlay": {
          const { sendToComms, chatCard } = evt.payload || {};
          setOverlay((o) => ({
            sendToComms: sendToComms ?? o.sendToComms,
            chatCard: chatCard ?? o.chatCard,
          }));
          break;
        }
        case "tab": {
          const { active } = evt.payload || {};
          if (active) setActiveTab(active);
          break;
        }
        case "message": {
          const { from = "agent", text } = evt.payload || {};
          if (text) setMessages((prev) => [...prev, { from, text }]);
          break;
        }
        case "supervisor": {
          const { state } = evt.payload || {};
          if (state) setStatus((s) => ({ ...s, supervisor: state }));
          break;
        }
        default:
          break;
      }
    }, { reconnect: true })
    : null;

  const logsByStep = useMemo(() => ({
    validation: status.validation === 'running' ? ['Agent is validating the input'] : status.validation === 'done' ? ['Validation complete'] : ['Waiting to start'],
    query: status.query === 'running' ? ['Agent is processing the query'] : status.query === 'done' ? ['Query processing complete'] : ['Waiting to start'],
    translation: ['Agent is reading the data'],
    guardrail: ['Agent is reading the data'],
    history: bottomBanner && bottomBanner.type === 'history' ? ['Agent is reading the data'] : ['Agent is reading the data'],
    scenario: ['Agent is reading the data'],
    summarizer: ['Agent is reading the data'],
  }), [status, bottomBanner]);

  const handleSend = () => {
    if (!simulationInput.trim()) return;
    const text = simulationInput.trim();
    setMessages((prev) => [...prev, { from: "user", text }]);
    setSimulationInput("");
    if (onSend) onSend(text);
    // Prefer socket if enabled; otherwise run mock
    if (socket && socket.connected) {
      socket.send({ type: "user:message", payload: { text } });
      socket.send({ type: "run" });
    } else if (mockEnabled && !runningRef.current) {
      runMockFlow();
    }
  };

  // Mock agent flow: sequentially advance through frames matching backend architecture
  const runMockFlow = async () => {
    if (runningRef.current) return;
    runningRef.current = true;
    if (onRunStart) onRunStart();

    const delay = (ms) => new Promise((res) => setTimeout(res, ms));

    // Start processing
    setHeaderCaption("Processing");
    setShowCommAgent(true);
    setActiveTab("insight");
    setSupervisorNote("");
    setLinks({ supToInsight: false, insightToValidation: false, insightToQuery: false, aiToQuery: false, supToComms: false });
    setBottomBanner(null);
    setIterationCount(undefined);

    await delay(300);

    // Phase 1: Supervisor evaluates requirements
    setStatus((s) => ({ ...s, supervisor: "running" }));
    setSupervisorNote("Evaluating Requirements…");
    setLinks((l) => ({ ...l, supToInsight: true }));
    await delay(800);

    // Phase 2: Insights Flow - Query Processing Agent
    setLinks((l) => ({ ...l, insightToValidation: true }));
    setStatus((s) => ({ ...s, query: "running" }));
    setBottomBanner({ title: "Query Processing Agent", subtitle: "Analyzing Requirements", type: "transfer" });
    await delay(900);

    // Phase 3: Validation Agent
    setStatus((s) => ({ ...s, query: "done", validation: "running" }));
    setLinks((l) => ({ ...l, insightToQuery: true }));
    setBottomBanner({ title: "Validation Agent", subtitle: "Checking Feasibility", type: "transfer" });
    await delay(1000);
    setStatus((s) => ({ ...s, validation: "done" }));
    setIterationCount(2);

    // Phase 4: Scheme Recommendation Flow - Scenario Builder Agent
    setActiveTab("scheme");
    setStatus((s) => ({ ...s, scenario: "running" }));
    setBottomBanner({ title: "Scenario Builder Agent", subtitle: "Building Scenarios", type: "transfer" });
    await delay(1000);
    setStatus((s) => ({ ...s, scenario: "done" }));

    // Phase 5: Business Translation Agent
    setStatus((s) => ({ ...s, translation: "running" }));
    setBottomBanner({ title: "Business Translation Agent", subtitle: "Translating Schemes", type: "transfer" });
    await delay(900);
    setStatus((s) => ({ ...s, translation: "done" }));

    // Phase 6: Historical Scheme Check Agent
    setStatus((s) => ({ ...s, history: "running" }));
    setBottomBanner({ title: "Historical Scheme Check", subtitle: "Checking Historical Data", type: "history" });
    setIterationCount(5);
    await delay(1000);
    setStatus((s) => ({ ...s, history: "done" }));

    // Phase 7: Business Guardrail & Validation Agent
    setStatus((s) => ({ ...s, guardrail: "running" }));
    setBottomBanner({ title: "Business Guardrail & Validation", subtitle: "Validating Against Rules", type: "transfer" });
    await delay(1000);
    setStatus((s) => ({ ...s, guardrail: "done" }));

    // Phase 8: Summarizer and Recommender Agent
    setStatus((s) => ({ ...s, summarizer: "running" }));
    setBottomBanner({ title: "Summarizer and Recommender", subtitle: "Generating Final Recommendation", type: "transfer" });
    await delay(1100);
    setStatus((s) => ({ ...s, summarizer: "done" }));

    // Final: Communication Agent
    setStatus((s) => ({ ...s, supervisor: "done" }));
    setSupervisorNote("Sending Results");
    setLinks((l) => ({ ...l, supToComms: true }));
    setBottomBanner({ title: "Sending to Communication Agent", subtitle: "Supervisor Agent", type: "send" });
    await delay(900);
    setBottomBanner(null);
    setHeaderCaption("Completed");

    // Keep all completed connections visible (don't reset links)
    runningRef.current = false;
    if (onRunComplete) onRunComplete();
  };

  return (
    <Box sx={{ 
      display: "flex", 
      height: isChatMaximized ? "100vh" : "100%", 
      width: isChatMaximized ? "100vw" : "100%",
      bgcolor: "#ffffff", 
      p: 0,
      position: isChatMaximized ? 'fixed' : 'relative',
      inset: isChatMaximized ? 0 : 'auto',
      zIndex: isChatMaximized ? 1200 : 'auto',
      overflow: 'hidden'
    }}>
      {isChatMaximized && (
        <Box sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 56,
          display: 'flex',
          alignItems: 'center',
          px: 2,
          borderBottom: BORDER_STYLE,
          bgcolor: '#fff',
          zIndex: 1400
        }}>
         <Typography variant="h6" sx={{ fontWeight: 600 }}>Chat for live Insights</Typography>
          <IconButton aria-label="minimize-fullscreen" onClick={() => setIsChatMaximized(false)} sx={{ ml: 'auto', color: '#62748E' }}>
            <FullscreenExitIcon />
          </IconButton>
        </Box>
      )}
      
      {/* Left Panel - Chat for live Insights */}
      <ChatPanel
        messages={messages}
        simulationInput={simulationInput}
        setSimulationInput={setSimulationInput}
        handleSend={handleSend}
        isChatMaximized={isChatMaximized}
        setIsChatMaximized={setIsChatMaximized}
        initialHelper={initialHelper}
      />

      {/* Right Panel - Agentic Workflow */}
      <Box sx={{ flex: 1, overflow: "auto", background: "#ffffff", mt: isChatMaximized ? '56px' : 0 }}>
        {/* Header */}
        <Box sx={{ mb: 3, p: 1.8, borderBottom: BORDER_STYLE,display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <Box sx={{ display: "flex",flexDirection:"column", gap: 1 }}>
            <Box>
              <Typography variant="h5" sx={{ fontWeight: "400", mb: 0.5, fontSize: 16, color: "#0F172B" }}>{title}</Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              {headerCaption == "Processing"?<Avatar src={LoaderCircle} sx={{ width: 18, height: 18, bgcolor: "#E3F2FD", color: "#1677FF" }}/>:
              <Avatar src={Vector} sx={{ width: 15, height: 8, bgcolor: "transparent" }} variant="square" />}
              <Typography variant="body2" sx={{ fontWeight: "400", fontSize: 14, color: "#62748E" }}>{headerCaption}</Typography>
            </Box>
          </Box>
          <Box>
            <ViewSidebarOutlinedIcon onClick={() => setIsPanelOpen(true)} sx={{ cursor: "pointer", color: "#62748E" }}/>
          </Box>
        </Box>

        <Box sx={{ p: 3, position: "relative", minHeight: 800 }}>
          {/* SVG for LineConnectors - covers entire workflow area */}
          {SHOW_CONNECTORS && (
                      
          
            <svg
              ref={svgRef}
              style={{
                position: 'absolute',
                top: 0, left: 0, width: '100%', height: '100%',
                pointerEvents: 'none',
                zIndex: 5, // ↑ was 0
              }}
            >


              {/* Dynamic LineConnector components rendered inside SVG */}
              {svgRef.current && (
                <>

                  {/* Supervisor → Insight header (dashed while evaluating) */}
                  {links.supToInsight && supervisorRef.current && insightHeaderRef.current && (
                    <LineConnector
                      fromRef={supervisorRef}
                      toRef={insightHeaderRef}
                      svgRef={svgRef}
                      // Figma shows drop from bottom of the Supervisor into top of the header
                      xKey="center" yKey="bottom"
                      toXKey="center" toYKey="top"
                      route="vhv"        // vertical→horizontal→vertical
                      gap={20}
                      phase={status.supervisor} // 'running' = dashed, 'done' = solid
                      marker="end"       // triangle tip on the header
                      colorRunning="#1677FF"
                      colorDone="#1677FF"
                      colorIdle="#C6CFDA"
                      thickness={1.3}
                      // small tune to avoid touching rounded corners
                      fromOffsetY={-10}
                      toOffsetY={-3}
                    />
                  )}



                  {/* Supervisor → Communication agent (left-pointing tip) */}
                  {links.supToComms && supervisorRef.current && communicationRef.current && (
                    <LineConnector
                      fromRef={supervisorRef}
                      toRef={communicationRef}
                      svgRef={svgRef}
                      xKey="left" yKey="bottom"
                      toXKey="left" toYKey="center"
                      route="hvh"      // across then down then across
                      gap={24}
                      phase={status.supervisor}
                      marker="end"
                      colorRunning="#1677FF"
                      colorDone="#1677FF"
                      colorIdle="#C6CFDA"
                      thickness={1}
                      fromOffsetY={-47}
                      toOffsetX={253}
                    />
                  )}



                  {/* Insight → Validation */}
                  {links.insightToValidation && insightHeaderRef.current && validationRef.current && (
                    <LineConnector
                      fromRef={insightHeaderRef}
                      toRef={validationRef}
                      svgRef={svgRef}
                      xKey="center" yKey="bottom"
                      toXKey="center" toYKey="top"
                      route="vhv"
                      gap={16}
                      phase={status.validation}
                      marker="end"
                      colorRunning="#1677FF"
                      colorDone="#1677FF"
                      colorIdle="#C6CFDA"
                      thickness={1.3}
                      fromOffsetX={1}
                      toOffsetX={1}
                    />
                  )}

                  {/* Insight → Query Processing */}
                  {links.insightToQuery && insightHeaderRef.current && queryRef.current && (
                    <LineConnector
                      fromRef={insightHeaderRef}
                      toRef={queryRef}
                      svgRef={svgRef}
                      xKey="left" yKey="bottom"
                      toXKey="left" toYKey="top"
                      route="vhv"
                      gap={16}
                      phase={status.query}
                      marker="end"
                      colorRunning="#1677FF"
                      colorDone="#1677FF"
                      colorIdle="#C6CFDA"
                      thickness={1.3}
                      fromOffsetX={-70}
                      toOffsetX={-70}
                    />
                  )}

                  {/* Validation  → Query Processing */}
                  {links.validationToQuery && validationRef.current && queryRef.current && (
                    <LineConnector
                      fromRef={validationRef}
                      toRef={queryRef}
                      svgRef={svgRef}
                      xKey="left" yKey="bottom"
                      toXKey="left" toYKey="top"
                      route="vhv"
                      gap={16}
                      phase={status.query}
                      marker="end"
                      colorRunning="#1677FF"
                      colorDone="#1677FF"
                      colorIdle="#C6CFDA"
                      thickness={1.3}
                      fromOffsetX={-70}
                      toOffsetX={-70}
                    />
                  )}


                  {/* Supervisor → Communication (more horizontal travel) */}
                  {/* {links.supToComms && supervisorRef.current && communicationRef.current && (
            <LineConnector
              fromRef={supervisorRef}
              toRef={communicationRef}
              svgRef={svgRef}
              xKey="left" yKey="bottom"
              toXKey="right" toYKey="center"
              route="hvh"
              gap={28}
              phase={status.supervisor}
              marker="end"
              colorRunning="#1677FF"
              colorDone="#1677FF"
              colorIdle="#C6CFDA"
              thickness={2}
              fromOffsetY={-6}
              toOffsetY={0}
            />
          )} */}

                </>
              )}
            </svg>
          )}

          {/* Communication + Supervisor cards */}
          <SupervisorSection
            supervisorRef={supervisorRef}
            communicationRef={communicationRef}
            showCommAgent={showCommAgent}
            supervisorNote={supervisorNote}
          />

          {/* Right Slide-out Panel (Reusable) */}
          <RightPanelDrawer
            open={isPanelOpen}
            onClose={() => setIsPanelOpen(false)}
            stepsLeft={[
              { key: 'validation', label: 'Validation' },
              { key: 'query', label: 'Query Processing' },
            ]}
            stepsRight={stepsRight.map((s) => ({ key: s.key, label: s.label }))}
            status={status}
            messages={messages}
            logsByStep={logsByStep}
            topOffset={isChatMaximized ? 56 : 96}
          />

          <Box sx={{ display: "flex", gap: 3 }}>
            {/* Left Resources Column */}
            <Box sx={{ width: 180, flexShrink: 0 }}>
              <Resources simulationActive={status.validation === "running" || status.query === "running"} attributionActive={status.summarizer === "done"} iterationCount={iterationCount} />
            </Box>

            {/* Agent Table Section */}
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
                    <Avatar 
                    src={isInsightRunning ? LoaderCircle : ExcludeGray} 
                    sx={{ 
                      width: 20, 
                      height: 20,
                      // bgcolor: isInsightRunning ? "#1976d2" : "transparent",
                      animation: isInsightRunning ? 'spin 1s linear infinite' : 'none',
                      '@keyframes spin': {
                        '0%': { transform: 'rotate(0deg)' },
                        '100%': { transform: 'rotate(360deg)' }
                      }
                    }}
                  />
                </Box>
                <Box sx={{
                  flex: 1, p: 1.5,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 1,
                  textAlign: "center",
                }}>
                  <Avatar src={ExcludeGray} sx={{ width: 40, height: 40 }}>
                  </Avatar>
                  <Typography fontSize={14} fontWeight={600} color={isInsightRunning ? "#9E9E9E" : activeTab === "scheme" ? "#1976d2" : "#8693A5"}>Scheme Recommendation</Typography>
                </Box>
              </Box>

              {/* Table Body */}
              <Box sx={{ display: "flex", position: "relative" }}>
                {/* LEFT COLUMN */}
                <Box sx={{ flex: 1, p: 2, 
                  display: "flex",
                  flexDirection:"column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 16,
                  textAlign: "center" }}>
                  <Stack spacing={2}>
                    {/* Validation */}
                    <Card ref={validationRef} sx={{ border: status.validation === "running" ? "2px dashed #1976d2" : status.validation === "done" ? "2px solid #1976d2" : "1px solid #E0E0E0", borderRadius: 2 }}>
                      <CardContent sx={{ display: "flex", alignItems: "center", py: 1.5 }}>
                        <Avatar sx={{ mr: 2, background:"none" }}>
                          <Box component="img" src={Exclude} alt="Validation" sx={{ width: 18, height: 18 }} />
                        </Avatar>
                        <Typography fontWeight={400} fontSize={16} color={status.validation === "running" ? "#1976d2" : "inherit"}>Validation</Typography>
                      </CardContent>
                    </Card>

                    {/* Query Processing */}
                    <Card ref={queryRef} sx={{ border: status.query === "running" ? "2px dashed #1976d2" : status.query === "done" ? "2px solid #1976d2" : "1px solid #E0E0E0", borderRadius: 2 }}>
                      <CardContent sx={{ display: "flex", alignItems: "center", py: 1.5 }}>
                        <Avatar sx={{ mr: 2,background:"none" }}>
                          <Box component="img" src={Exclude} alt="Query Processing" sx={{ width: 18, height: 18 }} />
                        </Avatar>
                        <Typography fontWeight={400} fontSize={16} color={status.query === "running" ? "#1976d2" : "inherit"}>Query Processing</Typography>
                      </CardContent>
                    </Card>
                  </Stack>

                   {/* banners */}
                  <Box sx={{ display: "flex", justifyContent: "center" }}>
                    {bottomBanner ? (
                      <Card sx={{ border: "1px solid #1976d2", borderRadius: 2, maxWidth: 560, bgcolor: bottomBanner.type === "send" ? "#E3F2FD" : "#FFFFFF" }}>
                        <CardContent sx={{ display: "flex", gap: 2, alignItems: "center" }}>
                          <Avatar sx={{ background:"none" , color: "#1976d2" }}>
                             <CheckCircleIcon />
                          </Avatar>
                          <Box sx={{ textAlign: "left" }}>
                            <Typography fontSize={14} color="#000F24" fontWeight={600}>{bottomBanner.title}</Typography>
                            <Typography fontSize={12} color="#5E7799" fontWeight={400}>{bottomBanner.subtitle}</Typography>
                          </Box>
                        </CardContent>
                      </Card>
                    ) : (
                      <Card sx={{ border: BORDER_STYLE, bgcolor: "#fff", borderRadius: 2, maxWidth: 560 }}>
                        <CardContent sx={{ display: "flex", gap: 2, alignItems: "center" }}>
                          <Avatar sx={{ background:"none" ,color: "#1976d2" }}>
                            <CheckCircleIcon />
                          </Avatar>
                          <Box sx={{ textAlign: "left" }}>
                            <Typography fontSize={14} color="#000F24" fontWeight={600}>Agentic system requires Human Intervention to validate and.</Typography>
                            <Typography fontSize={12} color="#5E7799" fontWeight={400}>Validation Agent</Typography>
                          </Box>
                        </CardContent>
                      </Card>
                    )}
                  </Box>
                </Box>

                {/* Vertical divider between columns - fixed height */}
                <Box sx={{
                  width: "1px",
                  bgcolor: "#E0E0E0",
                  height: "525px",
                }} />

                {/* RIGHT COLUMN */}
                <Box sx={{ flex: 1, p: 2, ...(isInsightRunning ? { opacity: 0.6, filter: "grayscale(100%)", pointerEvents: "none" } : {}) }}>
                  <Stack spacing={2}>
                    {stepsRight.map((s) => (
                      <AgentRow key={s.key} icon={s.icon} label={s.label} state={status[s.key]} />
                    ))}
                  </Stack>
                </Box>

                {/* Sending to communication agent overlay */}
                {overlay.sendToComms && (
                  <Box sx={{ position: "absolute", left: 80, bottom: 20 }}>
                    <Card sx={{ border: "1px solid #1976d2", bgcolor: "#E3F2FD", borderRadius: 2 }}>
                      <CardContent sx={{ py: 0.5, px: 1.5, display: "flex", alignItems: "center", gap: 1 }}>
                        <Typography fontSize={12} color="#1976d2">Sending to communication agent…</Typography>
                      </CardContent>
                    </Card>
                  </Box>
                )}

                {/* Chat to communication agent card */}
                {overlay.chatCard && (
                  <Box sx={{ position: "absolute", left: 56, bottom: 20 }}>
                    <Card sx={{ border: "2px solid #1976d2", borderRadius: 2 }}>
                      <CardContent sx={{ py: 1, px: 1.5, display: "flex", alignItems: "center", gap: 1 }}>
                        <Avatar sx={{ bgcolor: "#E3F2FD", color: "#1976d2" }}>
                          <ChatBubbleOutlineIcon />
                        </Avatar>
                        <Box>
                          <Typography fontSize={12} fontWeight={700} color="#1976d2">chat to communication agent</Typography>
                        </Box>
                      </CardContent>
                    </Card>
                  </Box>
                )}
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
      
    </Box>
  );
};

export default AgenticWorkflow;
