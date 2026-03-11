"use client";

import { useConfiguratorStore } from "@/lib/store";
import type { ModuleType } from "@/lib/types";

function ModuleIcon({ type }: { type: ModuleType }) {
  const base = "w-full h-full flex items-center justify-center";
  if (type === "16-key")
    return (
      <div className={`${base} grid grid-cols-4 gap-0.5 p-1`}>
        {Array(16).fill(0).map((_, i) => (
          <div key={i} className="w-1.5 h-1.5 rounded-sm bg-slate-600" />
        ))}
      </div>
    );
  if (type === "8-key")
    return (
      <div className={`${base} grid grid-cols-4 gap-0.5 p-1`}>
        {Array(8).fill(0).map((_, i) => (
          <div key={i} className="w-1.5 h-1.5 rounded-sm bg-slate-600" />
        ))}
      </div>
    );
  if (type === "6-key")
    return (
      <div className={`${base} grid grid-cols-3 gap-0.5 p-1`}>
        {Array(6).fill(0).map((_, i) => (
          <div key={i} className="w-1.5 h-1.5 rounded-sm bg-slate-600" />
        ))}
      </div>
    );
  if (type === "credit-cards")
    return (
      <div className={`${base} flex gap-0.5 p-1`}>
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="w-1 h-4 rounded bg-amber-600" />
        ))}
      </div>
    );
  if (type === "dual-locker")
    return (
      <div className={`${base} grid grid-cols-2 gap-0.5 p-1`}>
        <div className="border border-slate-500 rounded-sm" />
        <div className="border border-slate-500 rounded-sm" />
      </div>
    );
  if (type === "single-locker")
    return (
      <div className={`${base} p-1`}>
        <div className="w-full h-full border-2 border-slate-500 rounded-sm" />
      </div>
    );
  if (type === "blank")
    return <div className={`${base} bg-slate-100 rounded`} />;
  return null;
}

export function CabinetVisual() {
  const { system, cabinet, slots, accessReader } = useConfiguratorStore();

  if (!cabinet) return null;

  const isTouch = system === "keywatcher-touch";
  const gridCols = cabinet.layout === "grid-9" ? 3 : cabinet.layout === "grid-6" ? 3 : 1;
  const gridRows = cabinet.layout === "grid-9" ? 3 : cabinet.layout === "grid-6" ? 2 : cabinet.moduleCount;

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="w-full max-w-xs rounded-xl border-2 border-slate-300 bg-slate-100 shadow-lg overflow-hidden">
        {/* Cabinet body */}
        <div className="p-3 bg-gradient-to-b from-slate-200 to-slate-300">
          <div
            className="grid gap-2 min-h-[120px]"
            style={{
              gridTemplateColumns: `repeat(${gridCols}, 1fr)`,
              gridTemplateRows: `repeat(${gridRows}, 1fr)`,
            }}
          >
            {slots.map((mod, i) => (
              <div
                key={i}
                className="aspect-[4/3] min-h-[48px] rounded-lg bg-white border border-slate-300 flex items-center justify-center overflow-hidden"
              >
                {mod ? (
                  <ModuleIcon type={mod.type} />
                ) : (
                  <span className="text-slate-300 text-xs">Empty</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Control panel */}
        <div className="p-3 bg-slate-800 rounded-b-lg">
          <div className="flex items-center gap-3">
            <div
              className={`flex-1 rounded px-2 py-1.5 font-mono text-xs ${
                isTouch ? "bg-emerald-900 text-emerald-300" : "bg-slate-900 text-slate-300"
              }`}
            >
              {isTouch ? "KeyWatcher TOUCH" : "KeyWatcher"}
            </div>
            {accessReader !== "none" && (
              <div className="w-8 h-6 rounded bg-slate-600 flex items-center justify-center">
                <span className="text-[10px] text-slate-300">Reader</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
