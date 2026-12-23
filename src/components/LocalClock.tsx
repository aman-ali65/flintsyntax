"use client";

import { useEffect, useState } from "react";

export function LocalClock() {
  const [timeText, setTimeText] = useState<string>("--:--:--");
  const [zoneText, setZoneText] = useState<string>("LOCAL");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      try {
        const formatted = new Intl.DateTimeFormat(undefined, {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(now);
        const zone =
          Intl.DateTimeFormat().resolvedOptions().timeZone?.split("/").pop()?.replaceAll("_", " ") ??
          "LOCAL";
        setTimeText(formatted);
        setZoneText(zone.toUpperCase());
      } catch {
        setTimeText(now.toTimeString().slice(0, 8));
      }
    };

    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="clock-readout" aria-label="Current local time">
      <span className="clock-dot" aria-hidden="true" />
      <span>{timeText}</span>
      <span className="meta-muted">{zoneText}</span>
    </span>
  );
}
