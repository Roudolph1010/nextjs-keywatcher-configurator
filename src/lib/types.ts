export type SystemType = "keywatcher" | "keywatcher-touch";

export type ModuleType =
  | "16-key"
  | "8-key"
  | "6-key"
  | "credit-cards"
  | "dual-locker"
  | "single-locker"
  | "blank";

export type AccessReaderType = "none" | "proximity" | "barcode" | "magstripe";

export interface Module {
  id: string;
  type: ModuleType;
  label: string;
}

export interface CabinetOption {
  id: string;
  moduleCount: number;
  layout: "single" | "double" | "triple" | "grid-6" | "grid-9";
  label: string;
  width: number;
  height: number;
}

export interface ConfiguratorState {
  system: SystemType;
  cabinet: CabinetOption | null;
  slots: (Module | null)[];
  accessReader: AccessReaderType;
}

export const MODULE_TYPES: { type: ModuleType; label: string }[] = [
  { type: "16-key", label: "16-key" },
  { type: "8-key", label: "8-key" },
  { type: "6-key", label: "6-key" },
  { type: "credit-cards", label: "Credit/Access Cards" },
  { type: "dual-locker", label: "Dual Locker" },
  { type: "single-locker", label: "Single Locker" },
  { type: "blank", label: "Blank" },
];

export const CABINET_OPTIONS: CabinetOption[] = [
  { id: "1-mod", moduleCount: 1, layout: "single", label: "1 Module", width: 20.5, height: 26 },
  { id: "2-mod", moduleCount: 2, layout: "double", label: "2 Modules", width: 20.5, height: 32 },
  { id: "3-mod", moduleCount: 3, layout: "triple", label: "3 Modules", width: 20.5, height: 38 },
  { id: "6-mod", moduleCount: 6, layout: "grid-6", label: "6 Modules", width: 26, height: 38 },
  { id: "9-mod", moduleCount: 9, layout: "grid-9", label: "9 Modules", width: 26, height: 44 },
];

export const ACCESS_READERS: { type: AccessReaderType; label: string }[] = [
  { type: "none", label: "No Reader" },
  { type: "proximity", label: "Proximity Reader" },
  { type: "barcode", label: "Bar Code Reader" },
  { type: "magstripe", label: "Magstripe Reader" },
];
