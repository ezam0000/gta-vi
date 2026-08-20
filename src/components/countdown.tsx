"use client";

import { useEffect, useState } from "react";
import { LAUNCH_ISO } from "@/lib/site";

const LAUNCH = Date.parse(LAUNCH_ISO);

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}

export function Countdown() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const p = parts(LAUNCH - (now ?? LAUNCH));

  return (
    <div className="countdown" aria-live="polite">
      {(
        [
          ["Days", p.days],
          ["Hours", p.hours],
          ["Minutes", p.minutes],
          ["Seconds", p.seconds],
        ] as const
      ).map(([label, value]) => (
        <div key={label} className="countdown__cell">
          <span className="countdown__value">
            {now === null ? "--" : String(value).padStart(2, "0")}
          </span>
          <span className="countdown__label">{label}</span>
        </div>
      ))}
    </div>
  );
}
