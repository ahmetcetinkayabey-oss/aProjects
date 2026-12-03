"use client";

import { useState, type ReactNode } from "react";
import { L } from "@/components/t";

type Filter = "all" | "ski" | "camp";

const FILTERS: { id: Filter; tr: string; en: string }[] = [
  { id: "all", tr: "Tümü", en: "All" },
  { id: "ski", tr: "Pist ve kış otelleri", en: "Slope and winter hotels" },
  { id: "camp", tr: "Yüksek irtifa ve spor kampı", en: "High altitude and sports camps" },
];

/**
 * Kartları sunucuda üretilir; burada yalnızca CSS ile süzülür.
 * Her kartta `data-cat="ski camp"` gibi bir kategori listesi bulunur.
 */
export function AtfHotelFilter({ children }: { children: ReactNode }) {
  const [f, setF] = useState<Filter>("all");
  return (
    <div data-filter={f}>
      <div role="group" aria-label="Filtre" className="mt-6 flex flex-wrap gap-2">
        {FILTERS.map((x) => (
          <button
            key={x.id}
            type="button"
            aria-pressed={f === x.id}
            onClick={() => setF(x.id)}
            className={`rounded-sm px-4 py-2 text-sm font-bold transition-colors ${
              f === x.id ? "bg-ink text-white" : "border border-ink/30 text-on-surface hover:bg-surface-container"
            }`}
          >
            <L tr={x.tr} en={x.en} />
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 [[data-filter=camp]_&>article:not([data-cat~=camp])]:hidden [[data-filter=ski]_&>article:not([data-cat~=ski])]:hidden">
        {children}
      </div>
    </div>
  );
}
