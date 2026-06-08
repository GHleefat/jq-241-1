import { create } from "zustand";
import type { HiveStore, ProductionRecord } from "@/types";
import {
  createInitialHives,
  createInitialRecords,
  updateHive,
} from "@/data/mockData";
import {
  loadRecordsFromStorage,
  saveRecordsToStorage,
  generateRecordId,
} from "@/data/storage";

function getInitialRecords(): ProductionRecord[] {
  const stored = loadRecordsFromStorage();
  if (stored.length > 0) return stored;
  return createInitialRecords();
}

export const useHiveStore = create<HiveStore>((set, get) => ({
  hives: createInitialHives(),
  records: getInitialRecords(),
  selectedHiveId: null,

  setSelectedHiveId: (id) => set({ selectedHiveId: id }),

  updateHiveData: () =>
    set((state) => ({
      hives: state.hives.map(updateHive),
    })),

  addProductionRecord: (record) => {
    const newRecord: ProductionRecord = {
      ...record,
      id: generateRecordId(),
      createdAt: new Date().toISOString(),
    };
    set((state) => {
      const newRecords = [newRecord, ...state.records];
      saveRecordsToStorage(newRecords);
      return { records: newRecords };
    });
  },

  getRecordsByHive: (hiveId) =>
    get()
      .records.filter((r) => r.hiveId === hiveId)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt)),

  getStatusCounts: () => {
    const { hives } = get();
    return {
      normal: hives.filter((h) => h.status === "normal").length,
      warning: hives.filter((h) => h.status === "warning").length,
      critical: hives.filter((h) => h.status === "critical").length,
    };
  },
}));
