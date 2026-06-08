import type { Hive } from "@/types";
import { StatusBadge, getStatusConfig } from "./StatusBadge";
import { Thermometer, Droplets, Volume2, AlertTriangle } from "lucide-react";
import { TEMP_NORMAL, HUMIDITY_NORMAL, ACTIVITY_NORMAL } from "@/data/mockData";

interface Props {
  hive: Hive;
  onClick: () => void;
}

function isTempBad(t: number) {
  return t < TEMP_NORMAL.min || t > TEMP_NORMAL.max;
}
function isHumidBad(h: number) {
  return h < HUMIDITY_NORMAL.min || h > HUMIDITY_NORMAL.max;
}
function isActivityBad(a: number) {
  return a < ACTIVITY_NORMAL.min;
}

export default function HiveCard({ hive, onClick }: Props) {
  const cfg = getStatusConfig(hive.status);

  return (
    <button
      onClick={onClick}
      className={`relative w-full text-left bg-white rounded-2xl shadow-md hover:shadow-lg active:scale-[0.98] transition-all duration-200 overflow-hidden border ${cfg.border}`}
    >
      <StatusBadge status={hive.status} variant="bar" />

      {hive.status === "critical" && (
        <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-red-500 flex items-center justify-center animate-pulse-slow">
          <AlertTriangle className="w-3.5 h-3.5 text-white" />
        </div>
      )}

      <div className="pl-5 pr-4 py-4">
        <div className="flex items-center justify-between mb-2">
          <div>
            <div className="text-lg font-bold text-honey-800">{hive.id}</div>
            <div className="text-xs text-gray-500">{hive.name}</div>
          </div>
          <StatusBadge status={hive.status} />
        </div>

        <div className="grid grid-cols-3 gap-2 mt-3">
          <div className="flex flex-col items-start gap-1">
            <div
              className={`flex items-center gap-1 text-xs ${
                isTempBad(hive.temperature)
                  ? "text-red-500 font-semibold"
                  : "text-gray-500"
              }`}
            >
              <Thermometer className="w-3.5 h-3.5" />
              <span>温度</span>
            </div>
            <span
              className={`text-lg font-mono font-bold ${
                isTempBad(hive.temperature) ? "text-red-600" : "text-gray-800"
              }`}
            >
              {hive.temperature.toFixed(1)}°
            </span>
          </div>

          <div className="flex flex-col items-start gap-1">
            <div
              className={`flex items-center gap-1 text-xs ${
                isHumidBad(hive.humidity)
                  ? "text-red-500 font-semibold"
                  : "text-gray-500"
              }`}
            >
              <Droplets className="w-3.5 h-3.5" />
              <span>湿度</span>
            </div>
            <span
              className={`text-lg font-mono font-bold ${
                isHumidBad(hive.humidity) ? "text-red-600" : "text-gray-800"
              }`}
            >
              {hive.humidity.toFixed(0)}%
            </span>
          </div>

          <div className="flex flex-col items-start gap-1">
            <div
              className={`flex items-center gap-1 text-xs ${
                isActivityBad(hive.activityLevel)
                  ? "text-red-500 font-semibold"
                  : "text-gray-500"
              }`}
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>活跃度</span>
            </div>
            <span
              className={`text-lg font-mono font-bold ${
                isActivityBad(hive.activityLevel)
                  ? "text-red-600"
                  : "text-gray-800"
              }`}
            >
              {hive.activityLevel}%
            </span>
          </div>
        </div>
      </div>
    </button>
  );
}
