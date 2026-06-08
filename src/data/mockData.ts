import type { Hive, HiveStatus, ProductionRecord } from "@/types";

export const TEMP_NORMAL = { min: 32, max: 36 };
export const HUMIDITY_NORMAL = { min: 55, max: 75 };
export const ACTIVITY_NORMAL = { min: 40, max: 90 };

export function determineStatus(
  temperature: number,
  humidity: number,
  activityLevel: number,
): HiveStatus {
  let issues = 0;
  if (temperature < TEMP_NORMAL.min || temperature > TEMP_NORMAL.max) issues++;
  if (humidity < HUMIDITY_NORMAL.min || humidity > HUMIDITY_NORMAL.max)
    issues++;
  if (activityLevel < ACTIVITY_NORMAL.min) issues++;
  if (issues === 0) return "normal";
  if (issues === 1) return "warning";
  return "critical";
}

function randomInRange(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

export function generateWaveform(
  activity: number,
  length: number = 100,
): number[] {
  const data: number[] = [];
  const baseAmplitude = 0.2 + (activity / 100) * 0.7;
  for (let i = 0; i < length; i++) {
    const t = (i / length) * Math.PI * 8;
    const wave =
      Math.sin(t) * baseAmplitude * 0.6 +
      Math.sin(t * 2.3 + 1.1) * baseAmplitude * 0.3 +
      Math.sin(t * 0.7 + 0.5) * baseAmplitude * 0.2 +
      (Math.random() - 0.5) * 0.15;
    data.push(Math.max(-1, Math.min(1, wave)));
  }
  return data;
}

export function generateHistory(
  baseValue: number,
  variance: number,
  length: number = 24,
): number[] {
  const arr: number[] = [];
  let val = baseValue;
  for (let i = 0; i < length; i++) {
    val += (Math.random() - 0.5) * variance;
    arr.push(Math.round(val * 10) / 10);
  }
  return arr;
}

export function createInitialHives(): Hive[] {
  const hiveConfigs = [
    {
      id: "H01",
      name: "东-A1区 1号箱",
      tempOffset: 0,
      humidOffset: 0,
      activityOffset: 0,
    },
    {
      id: "H02",
      name: "东-A1区 2号箱",
      tempOffset: 4,
      humidOffset: -12,
      activityOffset: -25,
    },
    {
      id: "H03",
      name: "东-A2区 3号箱",
      tempOffset: 1,
      humidOffset: 3,
      activityOffset: 5,
    },
    {
      id: "H04",
      name: "西-B1区 4号箱",
      tempOffset: -2,
      humidOffset: 5,
      activityOffset: -8,
    },
    {
      id: "H05",
      name: "西-B1区 5号箱",
      tempOffset: 0,
      humidOffset: 0,
      activityOffset: 3,
    },
    {
      id: "H06",
      name: "西-B2区 6号箱",
      tempOffset: 6,
      humidOffset: 18,
      activityOffset: -35,
    },
    {
      id: "H07",
      name: "南-C1区 7号箱",
      tempOffset: -1,
      humidOffset: -2,
      activityOffset: 8,
    },
    {
      id: "H08",
      name: "南-C1区 8号箱",
      tempOffset: 2,
      humidOffset: -5,
      activityOffset: -18,
    },
  ];
  return hiveConfigs.map((cfg) => {
    const temp = 34 + cfg.tempOffset + randomInRange(-0.5, 0.5);
    const humidity = 65 + cfg.humidOffset + randomInRange(-2, 2);
    const activity = Math.max(
      10,
      Math.min(100, 65 + cfg.activityOffset + randomInRange(-5, 5)),
    );
    return {
      id: cfg.id,
      name: cfg.name,
      temperature: Math.round(temp * 10) / 10,
      humidity: Math.round(humidity * 10) / 10,
      activityLevel: Math.round(activity),
      status: determineStatus(temp, humidity, activity),
      lastUpdate: new Date(),
      temperatureHistory: generateHistory(temp, 1.2, 24),
      humidityHistory: generateHistory(humidity, 4, 24),
      soundWaveData: generateWaveform(activity, 120),
    };
  });
}

export function updateHive(hive: Hive): Hive {
  const tempDelta = (Math.random() - 0.5) * 0.8;
  const humidDelta = (Math.random() - 0.5) * 2;
  const activityDelta = (Math.random() - 0.5) * 8;

  const newTemp = Math.round((hive.temperature + tempDelta) * 10) / 10;
  const newHumidity = Math.round((hive.humidity + humidDelta) * 10) / 10;
  const newActivity = Math.max(
    10,
    Math.min(100, Math.round(hive.activityLevel + activityDelta)),
  );

  const newTempHistory = [...hive.temperatureHistory.slice(1), newTemp];
  const newHumidHistory = [...hive.humidityHistory.slice(1), newHumidity];

  return {
    ...hive,
    temperature: newTemp,
    humidity: newHumidity,
    activityLevel: newActivity,
    status: determineStatus(newTemp, newHumidity, newActivity),
    lastUpdate: new Date(),
    temperatureHistory: newTempHistory,
    humidityHistory: newHumidHistory,
    soundWaveData: generateWaveform(newActivity, 120),
  };
}

const today = () => new Date().toISOString().slice(0, 10);

export function createInitialRecords(): ProductionRecord[] {
  return [
    {
      id: "r1",
      hiveId: "H01",
      date: today(),
      weight: 2.5,
      note: "上午取蜜",
      createdAt: new Date().toISOString(),
    },
    {
      id: "r2",
      hiveId: "H03",
      date: today(),
      weight: 3.2,
      createdAt: new Date().toISOString(),
    },
    {
      id: "r3",
      hiveId: "H05",
      date: today(),
      weight: 1.8,
      note: "花期开始",
      createdAt: new Date().toISOString(),
    },
    {
      id: "r4",
      hiveId: "H07",
      date: today(),
      weight: 2.9,
      createdAt: new Date().toISOString(),
    },
  ];
}
