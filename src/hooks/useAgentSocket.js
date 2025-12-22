import { useEffect, useRef, useState } from 'react';

/**
 * Minimal WebSocket hook for agent workflow
 * - url: ws(s) endpoint
 * - onEvent: callback for parsed JSON events { type, payload }
 * - options: { protocols, reconnect, retryMs }
 */
export default function useAgentSocket(url, onEvent, options = {}) {
  const { protocols, reconnect = false, retryMs = 2000, onOpen, onClose, onError } = options;
  const wsRef = useRef(null);
  const [connected, setConnected] = useState(false);
  const [lastMessage, setLastMessage] = useState(null);
  const tryingRef = useRef(false);

  useEffect(() => {
    if (!url) return;

    const connect = () => {
      if (tryingRef.current) return;
      tryingRef.current = true;
      try {
        const ws = new WebSocket(url, protocols);
        wsRef.current = ws;

        ws.onopen = () => {
          setConnected(true);
          tryingRef.current = false;
          if (onOpen) onOpen();
        };
        ws.onmessage = (ev) => {
          setLastMessage(ev.data);
          try {
            const data = JSON.parse(ev.data);
            if (onEvent && data && typeof data === 'object') onEvent(data);
          } catch {
            // non-JSON message
            if (onEvent) onEvent({ type: 'raw', payload: ev.data });
          }
        };
        ws.onerror = (err) => {
          if (onError) onError(err);
        };
        ws.onclose = () => {
          setConnected(false);
          if (onClose) onClose();
          wsRef.current = null;
          tryingRef.current = false;
          if (reconnect) {
            setTimeout(() => connect(), retryMs);
          }
        };
      } catch (e) {
        tryingRef.current = false;
      }
    };

    connect();

    return () => {
      if (wsRef.current) {
        try { wsRef.current.close(); } catch {}
        wsRef.current = null;
      }
    };
  }, [url]);

  const send = (data) => {
    const ws = wsRef.current;
    if (!ws || ws.readyState !== WebSocket.OPEN) return false;
    try {
      const payload = typeof data === 'string' ? data : JSON.stringify(data);
      ws.send(payload);
      return true;
    } catch {
      return false;
    }
  };

  return { connected, send, lastMessage };
}
