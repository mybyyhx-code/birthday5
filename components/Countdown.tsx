"use client";

import { useEffect, useMemo, useState } from "react";

function getDaysLeft(unlockDateIso: string) {
  const unlockTime = new Date(unlockDateIso).getTime();
  const diff = unlockTime - Date.now();
  return Math.max(0, Math.ceil(diff / 86_400_000));
}

export function Countdown({ unlockDateIso }: { unlockDateIso: string }) {
  const initialDays = useMemo(() => getDaysLeft(unlockDateIso), [unlockDateIso]);
  const [daysLeft, setDaysLeft] = useState(initialDays);

  useEffect(() => {
    const update = () => setDaysLeft(getDaysLeft(unlockDateIso));
    update();
    const interval = window.setInterval(update, 60_000);
    return () => window.clearInterval(interval);
  }, [unlockDateIso]);

  return (
    <p className="rounded-full border border-biscuit/70 bg-paper/80 px-4 py-2 text-sm text-muted shadow-sm">
      距离7月21日还有 <span className="font-semibold text-ink">{daysLeft}</span>{" "}
      天
    </p>
  );
}
