"use client";

import { useConfiguratorStore } from "@/lib/store";
import { ACCESS_READERS } from "@/lib/types";
import type { AccessReaderType } from "@/lib/types";

export function Step4AccessReaders() {
  const { accessReader, setAccessReader } = useConfiguratorStore();

  return (
    <div className="space-y-6">
      <p className="text-slate-600 text-sm">
        Add an access reader to control who can use the system. No Reader is suitable when access is managed separately.
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {ACCESS_READERS.map((r) => {
          const isSelected = accessReader === r.type;
          return (
            <button
              key={r.type}
              type="button"
              onClick={() => setAccessReader(r.type as AccessReaderType)}
              className={`flex flex-col items-center p-5 rounded-xl border-2 transition-all ${
                isSelected
                  ? "border-sky-500 bg-sky-50 shadow-md"
                  : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              <div className="w-16 h-12 rounded-lg bg-slate-200 mb-3 flex items-center justify-center">
                {r.type === "none" ? (
                  <span className="text-slate-400 text-xs">—</span>
                ) : (
                  <div className="w-8 h-6 rounded bg-slate-500" />
                )}
              </div>
              <span className="font-medium text-slate-900 text-sm text-center">{r.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
