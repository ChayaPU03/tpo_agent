import { useRef, useEffect, useState } from "react";
import { Box, Card, Typography, Avatar } from "@mui/material";
import { InfoCircleOutlined, InfoCircleTwoTone } from "@ant-design/icons";
import pictureLogo from "../../assets/pictureLogo.svg";
import LineConnector from "./LineConnector";
import { keyframes } from "@emotion/react";
import { AgentCard } from "./AgentCard";
import { useSocket } from "../../providers/SocketContext";

const statusColors = {
  "in progress": "#1890ff", // light blue border
  completed: "#52c41a", // green border
  inactive: "gray", // gray border
};

const backgroundColors = {
  "in progress": "#e6f4ff", // light blue background
  completed: "#f6ffed", // light green background
  inactive: "#f0f0f0", // gray background
};

const AgentWorkFlowReusable = ({
  agentsData,
  socketData,
  updatedSocket,
  presentSocketData,
  processCompleted,
  resetSocketState,
  bgcolor = "#daffe0",
  // flow,
  reset,
}) => {
  const svgRef = useRef(null);
  const parentRef = useRef(null);
  const childRefs = agentsData
    ?.filter((a) => a.type !== "parent")
    ?.map(() => useRef(null));

  const parentAgent = agentsData.find((a) => a.type === "parent");
  const childAgents = agentsData.filter((a) => a.type !== "parent");

  const [refreshKey, setRefreshKey] = useState(0);
  const [localSocketData, setLocalSocketData] = useState(updatedSocket || []);
  console.log("local11111", localSocketData, updatedSocket);

  const [blinkingInfo, setBlinkingInfo] = useState({
    direction: null,
    color: null,
    lastCompletedDirection: null,
  });

  const handleReset = () => {
    resetSocketState();
    setBlinkingInfo({
      direction: null,
      color: null,
      lastCompletedDirection: null,
    });
  };

  const getAgentStatusAndMessage = (agentName) => {
    const nameLower = agentName?.trim().toLowerCase();
    const latestEntry = localSocketData?.find(
      (msg) => msg?.agent_name?.trim().toLowerCase() === nameLower
    );

    console.log("localSocketData", agentName, latestEntry, localSocketData);

    if (!latestEntry)
      return { status: "inactive", action: "", showPulse: false };

    // 🔹 Special handling for Supervisor Agent
    if (nameLower === "supervisor agent") {
      const isPresent =
        presentSocketData?.agent_name?.trim().toLowerCase() === nameLower;

      return {
        status: isPresent ? "in progress" : "completed",
        action: latestEntry?.activity,
        showPulse: isPresent,
      };
    }

    const status = getAgentStatusFromActivity(latestEntry?.activity, latestEntry);
    const isActive =
      presentSocketData?.agent_name?.trim().toLowerCase() === nameLower &&
      status === "in progress";

    return {
      status,
      action: latestEntry.activity,
      showPulse: isActive,
    };
  };

  useEffect(() => {
    setLocalSocketData(updatedSocket);
  }, [updatedSocket]);

  useEffect(() => {
    if (reset) {
      handleReset();
    }
  }, [reset]);

  useEffect(() => {
    const latestBlinking = getBlinkingState();
    console.log("latest",latestBlinking);

    if (!latestBlinking?.direction) {
      // When blinking stops, store the last completed direction
      console.log("found");
      setBlinkingInfo((prev) => ({
        direction: latestBlinking?.direction,
        color: latestBlinking?.color,
        lastCompletedDirection: latestBlinking?.lastCompletedDirection,
      }));
    } else {
      // Blinking in progress
      setBlinkingInfo({
        direction: latestBlinking?.direction,
        color: latestBlinking?.color,
        lastCompletedDirection: null,
      });
    }
  }, [localSocketData]);

  const getBlinkingState = () => {
    const latest = localSocketData
      ?.reverse()
      ?.find(
        (msg) => msg?.color_code && typeof msg.status_code !== "undefined"
      );

    console.log("localSocketfound", localSocketData, latest);

    // If no valid blinking message or status_code is false, stop blinking
    if (!latest || latest.status_code === false) {
      return { direction: null, color: null, lastCompletedDirection : latest?.color_code };
    }

    return {
      direction: latest.color_code,
      color:
        statusColors[
          getAgentStatusFromActivity(
            JSON.stringify(latest.activity),
            latest
          )
        ],
    };
  };

  const getAgentStatusFromActivity = (activity = "", latest) => {
    console.log("latest", latest);
    const act = activity.toLowerCase();
    if ((act.includes("complete") || act.includes("completed")) && !act.includes("incomplete")) {
      return "completed";
    } else if (
      act.includes("assigning") ||
      act.includes("parsing") ||
      act.includes("checking") ||
      act.includes("drafting") ||
      act.includes("finding") 
    ) {
      return "in progress";
    }

    return "inactive";
  };

  const renderAgentCard = (agent, index, ref) => {
    const { status, showPulse } = getAgentStatusAndMessage(agent.agent_name);

    return (
      <Box
        key={agent?.agent_name}
        ref={ref}
        sx={{
          width: "100px",
          aspectRatio: "1 / 1",
          borderRadius: 2,
          border: `2px solid ${statusColors[status.toLowerCase()] || "gray"}`,
          boxSizing: "border-box",
          backgroundColor:
            backgroundColors[status.toLowerCase()] || backgroundColors.inactive,
          transition: "background-color 0.3s ease, border-color 0.3s ease",
        }}
      >
        <AgentCard agent={{ ...agent, status }} showPulse={showPulse} />
      </Box>
    );
  };

  const childStatuses = childAgents.map((agent, index) => {
    const { status } = getAgentStatusAndMessage(agent.agent_name);

    const activate = status.toLowerCase() === "in progress";

    return {
      ref: childRefs[index],
      activate,
      color: statusColors[status?.toLowerCase()] || statusColors["inactive"],
    };
  });

  console.log("blink", blinkingInfo);


  return (
    <>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 2,
          mb: 1,
        }}
      >
        <Typography
          fontSize="smaller"
          sx={{
            animation:
              blinkingInfo?.direction === "Passenger>>>MRC"
                ? "blinker 1s linear infinite !important"
                : "none",
            color:
              blinkingInfo?.direction === "Passenger>>>MRC"
                ? "#1677b3"
                : blinkingInfo.lastCompletedDirection === "Passenger>>>MRC"
                  ? "green"
                  : "text.secondary",
            fontWeight:
              blinkingInfo.direction === "Passenger>>>MRC" ? "bold" : "normal",
          }}
        >
          Passenger &gt;&gt;&gt; MRC
        </Typography>

        <Typography>|</Typography>

        <Typography
          fontSize="smaller"
          sx={{
            animation:
              blinkingInfo.direction === "MRC>>>Passenger"
                ? "blinker 1s linear infinite !important"
                : "none",
            color:
              blinkingInfo.direction === "MRC>>>Passenger"
                ? "#1677b3"
                : blinkingInfo.lastCompletedDirection === "MRC>>>Passenger"
                  ? "green"
                  : "text.secondary",
            fontWeight:
              blinkingInfo.direction === "MRC>>>Passenger" ? "bold" : "normal",
          }}
        >
          MRC &gt;&gt;&gt; Passenger
        </Typography>
      </Box>
      <Box
        sx={{
          position: "relative",
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 1,
          borderRadius: 2,
          bgcolor: bgcolor,
        }}
        ref={svgRef}
      >
        {/* SVG Lines */}
        <svg
          key={refreshKey}
          id="agent-svg"
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            top: 0,
            left: 0,
            pointerEvents: "none",
            zIndex: 0,
          }}
        >
          {/* {childStatuses.map((child, index) => {
            const xKey = index % 2 === 0 ? "right" : "left";
            const toYKey = index < 2 ? "top" : "bottom";
            const MIN_LINE_SPACING = 5;
            const offsetAmount =
              (index - (childStatuses.length - 1) / 2) * MIN_LINE_SPACING;

            return (
              <LineConnector
                key={index}
                fromRef={child.ref}
                toRef={parentRef}
                svgRef={svgRef}
                xKey={xKey}
                yKey="center"
                toXKey="center"
                toYKey={toYKey}
                activate={child?.activate}
                color="gray"
                offsetX={offsetAmount}
              />
            );
          })} */}
          {childStatuses.map((child, index) => {
            const xKey = index % 2 === 0 ? "right" : "left";
            const toYKey = index < 2 ? "top" : "bottom";

            return (
              <LineConnector
                key={index}
                fromRef={child.ref}
                toRef={parentRef}
                svgRef={svgRef}
                xKey={xKey}
                yKey="center"
                toXKey="center"
                toYKey={toYKey}
                activate={child?.activate}
                color={child?.color}
              />
            );
          })}
        </svg>
        <Box
          sx={{
            flex: 1,
            width: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: 1,
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flex: 1,
              // px: 2,
            }}
          >
            {childAgents
              .slice(0, 2)
              .map((agent, idx) => renderAgentCard(agent, idx, childRefs[idx]))}
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              flex: 1,
            }}
          >
            {renderAgentCard(parentAgent, "parent", parentRef)}
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flex: 1,
              // px: 2,
            }}
          >
            {childAgents
              .slice(2)
              .map((agent, idx) =>
                renderAgentCard(agent, idx + 2, childRefs[idx + 2])
              )}
          </Box>
        </Box>
      </Box>
      {/* <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 2,
        }}
      >
        <Typography
          fontSize="smaller"
          sx={{
            animation:
              blinkingInfo.direction === "Passenger>>>MRC"
                ? "blinker 1s linear infinite !important"
                : "none",
            color:
              blinkingInfo.direction === "Passenger>>>MRC"
                ? "#1677b3"
                : blinkingInfo.lastCompletedDirection === "Passenger>>>MRC"
                  ? "green"
                  : "text.secondary",
            fontWeight:
              blinkingInfo.direction === "Passenger>>>MRC" ? "bold" : "normal",
          }}
        >
          Passenger &gt;&gt;&gt; MRC
        </Typography>

        <Typography
          fontSize="smaller"
          sx={{
            animation:
              blinkingInfo.direction === "MRC>>>Passenger"
                ? "blinker 1s linear infinite !important"
                : "none",
            color:
              blinkingInfo.direction === "MRC>>>Passenger"
                ? "#1677b3"
                : blinkingInfo.lastCompletedDirection === "MRC>>>Passenger"
                  ? "green"
                  : "text.secondary",
            fontWeight:
              blinkingInfo.direction === "MRC>>>Passenger" ? "bold" : "normal",
          }}
        >
          MRC &gt;&gt;&gt; Passenger
        </Typography>
      </Box> */}
    </>
  );
};

export default AgentWorkFlowReusable;
