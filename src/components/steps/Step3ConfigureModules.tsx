"use client";

import { useState } from "react";
import { useConfiguratorStore } from "@/lib/store";
import { MODULE_TYPES } from "@/lib/types";
import type { ModuleType } from "@/lib/types";
import type { Module } from "@/lib/types";
import { CabinetVisual } from "@/components/CabinetVisual";

const MODULE_ICONS: Record<ModuleType, React.ReactNode> = {
  "16-key": <div className="grid grid-cols-4 gap-0.5">{Array(16).fill(0).map((_, i) => <div key={i} className="w-1 h-1 rounded bg-slate-600" />)}</div>,
  "8-key": <div className="grid grid-cols-4 gap-0.5">{Array(8).fill(0).map((_, i) => <div key={i} className="w-1 h-1 rounded bg-slate-600" />)}</div>,
  "6-key": <div className="grid grid-cols-3 gap-0.5">{Array(6).fill(0).map((_, i) => <div key={i} className="w-1 h-1 rounded bg-slate-600" />)}</div>,
  "credit-cards": <div className="flex gap-0.5">{[1,2,3,4].map(i => <div key={i} className="w-0.5 h-3 bg-amber-600 rounded" />)}</div>,
  "dual-locker": <div className="grid grid-cols-2 gap-0.5"><div className="border border-slate-500 rounded" /><div className="border border-slate-500 rounded" /></div>,
  "single-locker": <div className="w-6 h-4 border-2 border-slate-500 rounded" />,
  "blank": <div className="w-6 h-4 bg-slate-200 rounded" />,
};

function ModuleThumb({ type, label, isDragging }: { type: ModuleType; label: string; isDragging?: boolean }) {
  return (
    <div
      className={`flex flex-col items-center p-3 rounded-lg border-2 transition-all ${
        isDragging ? "opacity-50 scale-95" : "border-slate-200 bg-white hover:border-sky-400 hover:bg-sky-50/50 cursor-grab active:cursor-grabbing"
      }`}
    >
      <div className="w-10 h-10 rounded-lg border flex items-center justify-center">{MODULE_ICONS[type]}</div>
      <span className="text-xs font-medium text-slate-700 mt-1 text-center">{label}</span>
    </div>
  );
}

type DragPayload = { type: "palette"; moduleType: ModuleType } | { type: "slot"; slotIndex: number; module: Module };

export function Step3ConfigureModules() {
  const { cabinet, slots, setSlot } = useConfiguratorStore();
  const [dragOverSlot, setDragOverSlot] = useState<number | null>(null);
  const [draggingFrom, setDraggingFrom] = useState<string | null>(null);

  const filledCount = slots.filter(Boolean).length;
  const emptyCount = (cabinet?.moduleCount ?? 0) - filledCount;
  const allFilled = emptyCount === 0;

  if (!cabinet) return null;

  const gridCols = cabinet.layout === "grid-9" ? 3 : cabinet.layout === "grid-6" ? 3 : 1;
  const gridRows = cabinet.layout === "grid-9" ? 3 : cabinet.layout === "grid-6" ? 2 : cabinet.moduleCount;

  const handleDragStart = (e: React.DragEvent, payload: DragPayload) => {
    setDraggingFrom(payload.type === "palette" ? `palette-${payload.moduleType}` : `slot-${payload.slotIndex}`);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("application/json", JSON.stringify(payload));
    e.dataTransfer.setData("text/plain", JSON.stringify(payload));
  };

  const handleDragEnd = () => {
    setDraggingFrom(null);
    setDragOverSlot(null);
  };

  const handleDragOver = (e: React.DragEvent, slotIndex: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setDragOverSlot(slotIndex);
  };

  const handleDragLeave = () => {
    setDragOverSlot(null);
  };

  const handleDrop = (e: React.DragEvent, targetSlotIndex: number) => {
    e.preventDefault();
    setDragOverSlot(null);
    setDraggingFrom(null);

    const raw = e.dataTransfer.getData("application/json") || e.dataTransfer.getData("text/plain");
    if (!raw) return;

    try {
      const payload: DragPayload = JSON.parse(raw);
      if (payload.type === "palette") {
        const label = MODULE_TYPES.find(m => m.type === payload.moduleType)?.label ?? payload.moduleType;
        setSlot(targetSlotIndex, { id: `${targetSlotIndex}-${Date.now()}`, type: payload.moduleType, label });
      } else {
        const sourceMod = slots[payload.slotIndex];
        if (!sourceMod) return;
        if (payload.slotIndex === targetSlotIndex) return;
        const targetMod = slots[targetSlotIndex];
        setSlot(payload.slotIndex, targetMod ? { ...targetMod, id: `${payload.slotIndex}-${Date.now()}` } : null);
        setSlot(targetSlotIndex, { ...sourceMod, id: `${targetSlotIndex}-${Date.now()}` });
      }
    } catch {
      // ignore parse errors
    }
  };

  const handleRemove = (slotIndex: number) => {
    setSlot(slotIndex, null);
  };

  return (
    <div className="space-y-6">
      {filledCount === 0 ? (
        <p className="text-slate-600 text-sm bg-slate-50 p-4 rounded-lg border border-slate-200">
          Drag modules from the palette below into the cabinet slots. Drag filled slots to reorder, or double-click to remove.
        </p>
      ) : (
        <p className="text-slate-600 text-sm">
          {allFilled ? (
            <span className="text-green-600 font-medium">All slots filled.</span>
          ) : (
            <span>{emptyCount} slot{emptyCount !== 1 ? "s" : ""} remaining.</span>
          )}
        </p>
      )}

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="order-2 lg:order-1">
          <div className="flex justify-center">
            <CabinetVisual />
          </div>
          <div
            className="mt-4 grid gap-2 max-w-xs mx-auto"
            style={{
              gridTemplateColumns: `repeat(${gridCols}, 1fr)`,
              gridTemplateRows: `repeat(${gridRows}, 1fr)`,
            }}
          >
            {slots.map((mod, i) => (
              <div
                key={i}
                draggable={!!mod}
                onDragStart={mod ? (e) => handleDragStart(e, { type: "slot", slotIndex: i, module: mod }) : undefined}
                onDragEnd={handleDragEnd}
                onDragOver={(e) => handleDragOver(e, i)}
                onDragLeave={handleDragLeave}
                onDrop={(e) => handleDrop(e, i)}
                onDoubleClick={mod ? () => handleRemove(i) : undefined}
                className={`aspect-[4/3] min-h-[56px] rounded-lg border-2 flex items-center justify-center transition-all ${
                  dragOverSlot === i
                    ? "border-sky-500 bg-sky-100 ring-2 ring-sky-300 ring-offset-2"
                    : mod
                      ? "border-slate-300 bg-white hover:border-slate-400 cursor-grab active:cursor-grabbing"
                      : "border-dashed border-slate-300 bg-slate-50"
                }`}
              >
                {mod ? (
                  <div className="flex flex-col items-center pointer-events-none">
                    <div className="w-8 h-8 flex items-center justify-center">{MODULE_ICONS[mod.type]}</div>
                    <span className="text-xs font-medium text-slate-700">{mod.label}</span>
                  </div>
                ) : (
                  <span className="text-slate-400 text-xs">Drop here</span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <p className="text-sm font-medium text-slate-700 mb-3">Drag modules into slots:</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {MODULE_TYPES.map((m) => (
              <div
                key={m.type}
                draggable
                onDragStart={(e) => handleDragStart(e, { type: "palette", moduleType: m.type })}
                onDragEnd={handleDragEnd}
                className="select-none"
              >
                <ModuleThumb
                  type={m.type}
                  label={m.label}
                  isDragging={draggingFrom === `palette-${m.type}`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
