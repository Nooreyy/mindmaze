"use client";

import { useEffect, useState } from "react";

function twoDigits(number) {
  return String(number).padStart(2, "0");
}

export default function GameTimer({ startedAt, completedAt }) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (completedAt) return;

    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [completedAt]);

  const end = completedAt ? new Date(completedAt).getTime() : now;
  const start = new Date(startedAt).getTime();
  const seconds = Math.max(0, Math.floor((end - start) / 1000));

  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);

  return (
    <span className="tabular-nums">
      {hours > 0 && `${hours}:`}
      {twoDigits(minutes)}:{twoDigits(seconds % 60)}
    </span>
  );
}
