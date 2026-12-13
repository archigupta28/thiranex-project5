import { useEffect, useState } from "react";

export function useStartup() {
  const [ready, setReady] = useState(() =>
    Boolean(sessionStorage.getItem("kapdaghar-started"))
  );

  useEffect(() => {
    if (ready) return;

    const timer = setTimeout(() => {
      sessionStorage.setItem("kapdaghar-started", "true");
      setReady(true);
    }, 600);

    return () => clearTimeout(timer);
  }, [ready]);

  return ready;
}
