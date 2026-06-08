import type { ProductionRecord } from "@/types";

const STORAGE_KEY = "bee_hive_production_records";

export function loadRecordsFromStorage(): ProductionRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    /* ignore */
  }
  return [];
}

export function saveRecordsToStorage(records: ProductionRecord[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  } catch {
    /* ignore */
  }
}

export function generateRecordId(): string {
  return "r" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}
