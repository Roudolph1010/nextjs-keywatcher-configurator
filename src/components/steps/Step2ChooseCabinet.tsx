"use client";

import { useConfiguratorStore } from "@/lib/store";
import { CABINET_OPTIONS } from "@/lib/types";

export function Step2ChooseCabinet() {
  const { cabinet, setCabinet } = useConfiguratorStore();

  return (
    <div className="space-y-6">
      <p className="text-slate-600 text-sm">
        Most facilities use 2–3 modules. Choose based on how many key types or lockers you need.
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {CABINET_OPTIONS.map((c) => {
          const isSelected = cabinet?.id === c.id;
          const slotCount = c.moduleCount;
          const cols = c.layout === "grid-9" || c.layout === "grid-6" ? 3 : 1;
          const rows = c.layout === "grid-9" ? 3 : c.layout === "grid-6" ? 2 : slotCount;

          return (
            <button
              key={c.id}
              type="button"
              onClick={() => setCabinet(c)}
              className={`flex flex-col items-center p-4 rounded-xl border-2 transition-all ${
                isSelected
                  ? "border-sky-500 bg-sky-50 shadow-md"
                  : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              <div
                className="w-full aspect-[3/4] max-h-24 rounded-lg bg-slate-100 border border-slate-200 p-1 mb-3"
                style={{
                  display: "grid",
                  gridTemplateColumns: `repeat(${cols}, 1fr)`,
                  gridTemplateRows: `repeat(${rows}, 1fr)`,
                  gap: "2px",
                }}
              >
                {Array(slotCount)
                  .fill(0)
                  .map((_, i) => (
                    <div key={i} className="bg-white rounded-sm border border-slate-200" />
                  ))}
              </div>
              <span className="font-medium text-slate-900 text-sm">{c.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
