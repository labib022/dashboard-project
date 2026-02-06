import { useEffect, useState } from "react";
import { listenLogs } from "../firebase/log.service.js";

export default function useLogs() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const unsub = listenLogs(setLogs);
    return () => unsub();
  }, []);

  return logs;
}
