"use client";

import { useEffect, useState } from "react";
import { L } from "@/components/t";

/** ATF27 açılış günü (Türkiye saati). Yalnızca gün doğrulandı; saat bilgisi yok, bu yüzden günün başına sayılır. */
const TARGET = new Date("2027-10-26T00:00:00+03:00").getTime();

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}

/** Hero içinde ATF27 geri sayımı. Sunucu/istemci uyumsuzluğu olmasın diye ilk çizimde tire gösterir. */
export function AtfCountdown() {
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setLeft(TARGET - Date.now());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  if (left !== null && left <= 0) return null;
  const p = left === null ? null : parts(left);
  const cells = [
    { v: p?.days, trL: "Gün", enL: "Days", pad: 3 },
    { v: p?.hours, trL: "Saat", enL: "Hours", pad: 2 },
    { v: p?.minutes, trL: "Dakika", enL: "Minutes", pad: 2 },
    { v: p?.seconds, trL: "Saniye", enL: "Seconds", pad: 2 },
  ];

  return (
    <div className="w-full max-w-[360px] rounded-md border border-white/15 bg-white/5 p-5 backdrop-blur-sm">
      <p className="font-label-caps text-label-caps text-primary-container uppercase">
        <L tr="ATF27'ye kalan süre" en="Time until ATF27" />
      </p>
      <div className="mt-3 grid grid-cols-4 gap-2 text-center" role="timer" aria-live="off">
        {cells.map((c) => (
          <div key={c.enL} className="rounded-sm bg-ink/80 px-1 py-3">
            <span className="block text-2xl font-extrabold tabular-nums">
              {c.v === undefined ? "–" : String(c.v).padStart(c.pad, "0")}
            </span>
            <span className="text-[11px] text-white/60 uppercase">
              <L tr={c.trL} en={c.enL} />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
