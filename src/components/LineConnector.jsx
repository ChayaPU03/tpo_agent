
// LineConnector.jsx
import React, { useEffect, useRef } from 'react';

const edgePoint = (rect, xKey, yKey) => {
  let x, y;
  if (xKey === 'left') x = rect.left;
  else if (xKey === 'center') x = rect.left + rect.width / 2;
  else if (xKey === 'right') x = rect.right;
  else x = rect.left + rect.width / 2;

  if (yKey === 'top') y = rect.top;
  else if (yKey === 'center') y = rect.top + rect.height / 2;
  else if (yKey === 'bottom') y = rect.bottom;
  else y = rect.bottom;

  return { x, y };
};

const snap = (v) => Math.round(v) + 0.5;

// Build orthogonal path with elbow(s)
const buildElbowPath = ({ x1, y1, x2, y2, route = 'vhv', gap = 16 }) => {
  // 'vhv'  = vertical → horizontal → vertical
  // 'hvh'  = horizontal → vertical → horizontal
  // We use a middle rail so corners look balanced like the Figma shots.

  if (route === 'vhv') {
    // move a bit vertically from the start, then horizontally to the mid, then vertically to target
    const dy = y2 > y1 ? gap : -gap;
    const vx1 = x1;
    const vy1 = y1 + dy;

    const vx2 = x2;
    const vy2 = y2 - dy;

    const midX = (vx1 + vx2) / 2;

    return `M ${x1} ${y1}
            L ${vx1} ${vy1}
            L ${midX} ${vy1}
            L ${midX} ${vy2}
            L ${vx2} ${vy2}
            L ${x2} ${y2}`;
  } else {
    const dx = x2 > x1 ? gap : -gap;
    const hx1 = x1 + dx;
    const hy1 = y1;

    const hx2 = x2 - dx;
    const hy2 = y2;

    const midY = (hy1 + hy2) / 2;

    return `M ${x1} ${y1}
            L ${hx1} ${hy1}
            L ${hx1} ${midY}
            L ${hx2} ${midY}
            L ${hx2} ${hy2}
            L ${x2} ${y2}`;
  }
};

/**
 * LineConnector — Figma-style elbow connectors with phase styling & triangle markers
 */
const LineConnector = ({
  fromRef,
  toRef,
  svgRef,
  xKey = 'center',     // source edge / anchor
  yKey = 'bottom',
  toXKey = 'center',   // target edge / anchor
  toYKey = 'top',
  fromOffsetX = 0,     // fine-tune endpoints
  fromOffsetY = 0,
  toOffsetX = 0,
  toOffsetY = 0,
  route = 'vhv',       // 'vhv' | 'hvh'
  gap = 16,            // elbow gap (px)
  phase = 'idle',      // 'idle' | 'running' | 'done'
  colorRunning = '#1677FF',
  colorDone = '#1677FF',
  colorIdle = '#C6CFDA',
  thickness = 2,
  marker = 'end',      // 'end' | 'start' | 'none'
}) => {
  const pathRef = useRef(null);

  const updatePath = () => {
    if (!fromRef?.current || !toRef?.current || !svgRef?.current || !pathRef?.current) return;

    const svgRect  = svgRef.current.getBoundingClientRect();
    const fromRect = fromRef.current.getBoundingClientRect();
    const toRect   = toRef.current.getBoundingClientRect();

    const p1 = edgePoint(fromRect, xKey, yKey);
    const p2 = edgePoint(toRect,   toXKey, toYKey);

    let x1 = snap(p1.x - svgRect.left + fromOffsetX);
    let y1 = snap(p1.y - svgRect.top  + fromOffsetY);
    let x2 = snap(p2.x - svgRect.left + toOffsetX);
    let y2 = snap(p2.y - svgRect.top  + toOffsetY);

    const d = buildElbowPath({ x1, y1, x2, y2, route, gap });
    pathRef.current.setAttribute('d', d);
  };

  useEffect(() => {
    updatePath();
    const ro = new ResizeObserver(updatePath);
    if (fromRef?.current) ro.observe(fromRef.current);
    if (toRef?.current)   ro.observe(toRef.current);
    if (svgRef?.current)  ro.observe(svgRef.current);

    const onScroll  = () => updatePath();
    const onResize  = () => updatePath();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, [fromRef, toRef, svgRef, xKey, yKey, toXKey, toYKey, fromOffsetX, fromOffsetY, toOffsetX, toOffsetY, route, gap]);

  const color = phase === 'running' ? colorRunning
               : phase === 'done'   ? colorDone
               :                      colorIdle;

  const dash  = phase === 'running' ? '6 6' : undefined;

  // Marker that scales with stroke width and rotates with the path
  const markerId  = `arrowhead-${color}-${thickness}`;
  const markerUrl = marker !== 'none' ? `url(#${markerId})` : undefined;

  return (
    <g>
      <defs>
        <marker
          id={markerId}
          markerWidth="12" markerHeight="12"
          refX="10" refY="6"
          orient="auto"
          markerUnits="strokeWidth"
        >
          {/* triangle */}
          <polygon points="0 0, 12 6, 0 12" fill={color} />
        </marker>
      </defs>

      <path
        ref={pathRef}
        stroke={color}
        strokeWidth={thickness}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={dash}
        markerEnd={marker === 'end'   ? markerUrl : undefined}
        markerStart={marker === 'start' ? markerUrl : undefined}
        d="M 0 0"
      >
        {phase === 'running' && (
          <animate
            attributeName="stroke-dashoffset"
            from="0" to="-12"
            dur="0.8s" repeatCount="indefinite"
          />
        )}
      </path>
    </g>
  );
};

export default LineConnector;
