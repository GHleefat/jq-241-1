export type HiveStatus = "normal" | "warning" | "critical";

export interface Hive {
  id: string;
  name: string;
  temperature: number;
  humidity: number;
  status: HiveStatus;
  activityLevel: number;
  lastUpdate: Date;
  temperatureHistory: number[];
  humidityHistory: number[];
  soundWaveData: number[];
}

export interface ProductionRecord {
  id: string;
  hiveId: string;
  date: string;
  weight: number;
  note?: string;
  createdAt: string;
}

export interface HiveStore {
  hives: Hive[];
  records: ProductionRecord[];
  selectedHiveId: string | null;
  setSelectedHiveId: (id: string | null) => void;
  updateHiveData: () => void;
  addProductionRecord: (
    record: Omit<ProductionRecord, "id" | "createdAt">,
  ) => void;
  getRecordsByHive: (hiveId: string) => ProductionRecord[];
  getStatusCounts: () => { normal: number; warning: number; critical: number };
}
