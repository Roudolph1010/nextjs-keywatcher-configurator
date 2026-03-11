"use client";

import { create } from "zustand";
import type {
  ConfiguratorState,
  SystemType,
  CabinetOption,
  Module,
  ModuleType,
  AccessReaderType,
} from "./types";
import { CABINET_OPTIONS } from "./types";

const DEFAULT_CABINET = CABINET_OPTIONS[1]; // 2-module

interface ConfiguratorStore extends ConfiguratorState {
  setSystem: (system: SystemType) => void;
  setCabinet: (cabinet: CabinetOption) => void;
  setSlot: (index: number, module: Module | null) => void;
  setAccessReader: (reader: AccessReaderType) => void;
  reset: () => void;
  applyPreset: (preset: "popular" | "minimal" | "maximal") => void;
}

const initialState: ConfiguratorState = {
  system: "keywatcher",
  cabinet: DEFAULT_CABINET,
  slots: Array(DEFAULT_CABINET.moduleCount).fill(null),
  accessReader: "none",
};

export const useConfiguratorStore = create<ConfiguratorStore>((set) => ({
  ...initialState,

  setSystem: (system) => set({ system }),

  setCabinet: (cabinet) =>
    set({
      cabinet,
      slots: Array(cabinet.moduleCount).fill(null),
    }),

  setSlot: (index, module) =>
    set((state) => {
      if (!state.cabinet || index < 0 || index >= state.cabinet.moduleCount)
        return state;
      const newSlots = [...state.slots];
      newSlots[index] = module;
      return { slots: newSlots };
    }),

  setAccessReader: (accessReader) => set({ accessReader }),

  reset: () => set(initialState),

  applyPreset: (preset) =>
    set((state) => {
      if (preset === "popular") {
        const cabinet = CABINET_OPTIONS[1];
        return {
          cabinet,
          slots: [
            { id: "1", type: "16-key", label: "16-key" },
            { id: "2", type: "dual-locker", label: "Dual Locker" },
          ],
        };
      }
      if (preset === "minimal") {
        const cabinet = CABINET_OPTIONS[0];
        return {
          cabinet,
          slots: [{ id: "1", type: "8-key", label: "8-key" }],
        };
      }
      if (preset === "maximal") {
        const cabinet = CABINET_OPTIONS[4];
        const types: ModuleType[] = ["16-key", "8-key", "6-key", "credit-cards", "dual-locker", "single-locker", "blank", "8-key", "6-key"];
        const labels = ["16-key", "8-key", "6-key", "Credit/Access Cards", "Dual Locker", "Single Locker", "Blank", "8-key", "6-key"];
        return {
          cabinet,
          slots: types.map((type, i) => ({ id: String(i + 1), type, label: labels[i] })),
        };
      }
      return state;
    }),
}));
