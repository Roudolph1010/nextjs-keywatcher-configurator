"use client";

import { useConfiguratorStore } from "@/lib/store";
import type { SystemType } from "@/lib/types";

const SYSTEMS: { id: SystemType; label: string; sublabel: string }[] = [
  { id: "keywatcher", label: "KeyWatcher", sublabel: "Illuminated keypad interface" },
  { id: "keywatcher-touch", label: "KeyWatcher TOUCH", sublabel: "Touchscreen interface" },
];

export function Step1ChooseSystem() {
  const { system, setSystem } = useConfiguratorStore();

  return (
    <div className="space-y-6">
      <p className="text-slate-600 text-sm">
        Select the base system. KeyWatcher Touch offers access control integration and an expanded software feature set.
      </p>
      <div className="grid sm:grid-cols-2 gap-4">
        {SYSTEMS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setSystem(s.id)}
            className={`relative flex flex-col items-center p-6 rounded-xl border-2 transition-all text-left ${
              system === s.id
                ? "border-sky-500 bg-sky-50 shadow-md"
                : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
            }`}
          >
            {system === s.id && (
              <span className="absolute top-3 right-3">
                <svg className="w-5 h-5 text-sky-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </span>
            )}
            <div className="w-24 h-24 rounded-lg bg-slate-200 mb-4 flex items-center justify-center">
              {s.id === "keywatcher" ? (
                <div className="text-center">
                  <div className="w-12 h-8 bg-slate-400 rounded mx-auto mb-1" />
                  <div className="flex gap-1 justify-center">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                      <div key={n} className="w-4 h-4 rounded bg-slate-500" />
                    ))}
                  </div>
                </div>
              ) : (
                <div className="w-16 h-12 rounded bg-emerald-600 flex items-center justify-center text-white text-xs font-medium">
                  TOUCH
                </div>
              )}
            </div>
            <span className="font-semibold text-slate-900">{s.label}</span>
            <span className="text-sm text-slate-500 mt-1">{s.sublabel}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
