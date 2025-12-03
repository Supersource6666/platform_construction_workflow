import React, { useEffect, useRef } from 'react';

export default ({ logs = [] }) => {
  const logContainerRef = useRef(null);

  useEffect(() => {
    // Auto-scroll to the bottom when new logs are added
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="log-panel" ref={logContainerRef}>
      {logs.length === 0 ? (
        "日志信息窗口"
      ) : (
        logs.map((log, index) => <div key={index}>{log}</div>)
      )}
    </div>
  );
};
