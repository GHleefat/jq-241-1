import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useHiveStore } from "@/store/hiveStore";
import { StatusBadge } from "@/components/StatusBadge";
import WaveformCanvas from "@/components/WaveformCanvas";
import TempHumidityChart from "@/components/TempHumidityChart";
import ProductionModal from "@/components/ProductionModal";
import {
  ArrowLeft,
  Thermometer,
  Droplets,
  Volume2,
  Plus,
  ClipboardList,
} from "lucide-react";
import { TEMP_NORMAL, HUMIDITY_NORMAL, ACTIVITY_NORMAL } from "@/data/mockData";

export default function HiveDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const hives = useHiveStore((s) => s.hives);
  const getRecordsByHive = useHiveStore((s) => s.getRecordsByHive);
  const [modalOpen, setModalOpen] = useState(false);

  const hive = hives.find((h) => h.id === id);
  if (!hive) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-8">
        <div className="text-6xl mb-4">🐝</div>
        <p className="text-gray-500 mb-4">未找到该蜂箱</p>
        <button
          onClick={() => navigate("/")}
          className="px-6 py-2 bg-honey-500 text-white rounded-full"
        >
          返回首页
        </button>
      </div>
    );
  }

  const records = getRecordsByHive(hive.id);
  const todayRecords = records.filter(
    (r) => r.date === new Date().toISOString().slice(0, 10),
  );
  const todayTotal = todayRecords.reduce((s, r) => s + r.weight, 0);

  const tempBad =
    hive.temperature < TEMP_NORMAL.min || hive.temperature > TEMP_NORMAL.max;
  const humidBad =
    hive.humidity < HUMIDITY_NORMAL.min || hive.humidity > HUMIDITY_NORMAL.max;
  const activityBad = hive.activityLevel < ACTIVITY_NORMAL.min;

  const issues: string[] = [];
  if (tempBad)
    issues.push(
      `温度${hive.temperature > TEMP_NORMAL.max ? "过高" : "过低"}（正常 ${TEMP_NORMAL.min}~${TEMP_NORMAL.max}°C）`,
    );
  if (humidBad)
    issues.push(
      `湿度${hive.humidity > HUMIDITY_NORMAL.max ? "过高" : "过低"}（正常 ${HUMIDITY_NORMAL.min}~${HUMIDITY_NORMAL.max}%）`,
    );
  if (activityBad)
    issues.push(`蜂群活动强度偏低（正常 >${ACTIVITY_NORMAL.min}%）`);

  return (
    <div className="min-h-screen pb-24">
      <div className="sticky top-0 z-30 bg-gradient-to-b from-honey-500 to-honey-600 text-white">
        <div className="flex items-center justify-between px-4 py-3">
          <button
            onClick={() => navigate("/")}
            className="p-2 -ml-2 rounded-full hover:bg-white/15 transition"
            aria-label="返回"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="text-center flex-1">
            <div className="font-bold">{hive.id}</div>
            <div className="text-xs opacity-80">{hive.name}</div>
          </div>
          <div className="w-9" />
        </div>
        <div className="px-4 pb-4">
          <StatusBadge status={hive.status} />
        </div>
      </div>

      {issues.length > 0 && (
        <div className="mx-4 mt-4 p-4 rounded-xl bg-red-50 border border-red-200">
          <div className="text-sm font-semibold text-red-700 mb-2">
            ⚠️ 需要关注
          </div>
          <ul className="space-y-1">
            {issues.map((iss, i) => (
              <li
                key={i}
                className="text-sm text-red-600 flex items-start gap-2"
              >
                <span className="mt-0.5">•</span>
                <span>{iss}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="px-4 mt-4 grid grid-cols-3 gap-3">
        <div className="bg-white rounded-2xl p-4 shadow-md border border-gray-100">
          <div
            className={`flex items-center gap-1 text-xs mb-1 ${tempBad ? "text-red-500 font-semibold" : "text-gray-500"}`}
          >
            <Thermometer className="w-3.5 h-3.5" />
            <span>巢内温度</span>
          </div>
          <div
            className={`text-2xl font-bold font-mono ${tempBad ? "text-red-600 animate-pulse-slow" : "text-gray-800"}`}
          >
            {hive.temperature.toFixed(1)}°C
          </div>
          <div className="mt-2">
            <TempHumidityChart
              data={hive.temperatureHistory}
              color={tempBad ? "#EF4444" : "#F97316"}
              fillColor={
                tempBad ? "rgba(239,68,68,0.15)" : "rgba(249,115,22,0.15)"
              }
              min={28}
              max={42}
              unit="°"
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-md border border-gray-100">
          <div
            className={`flex items-center gap-1 text-xs mb-1 ${humidBad ? "text-red-500 font-semibold" : "text-gray-500"}`}
          >
            <Droplets className="w-3.5 h-3.5" />
            <span>巢内湿度</span>
          </div>
          <div
            className={`text-2xl font-bold font-mono ${humidBad ? "text-red-600 animate-pulse-slow" : "text-gray-800"}`}
          >
            {hive.humidity.toFixed(0)}%
          </div>
          <div className="mt-2">
            <TempHumidityChart
              data={hive.humidityHistory}
              color={humidBad ? "#EF4444" : "#0EA5E9"}
              fillColor={
                humidBad ? "rgba(239,68,68,0.15)" : "rgba(14,165,233,0.15)"
              }
              min={30}
              max={95}
              unit="%"
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-md border border-gray-100">
          <div
            className={`flex items-center gap-1 text-xs mb-1 ${activityBad ? "text-red-500 font-semibold" : "text-gray-500"}`}
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>活动强度</span>
          </div>
          <div
            className={`text-2xl font-bold font-mono ${activityBad ? "text-red-600 animate-pulse-slow" : "text-gray-800"}`}
          >
            {hive.activityLevel}%
          </div>
          <div className="mt-3 h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${
                activityBad
                  ? "bg-red-500"
                  : hive.activityLevel > 75
                    ? "bg-meadow-500"
                    : "bg-honey-500"
              }`}
              style={{ width: `${hive.activityLevel}%` }}
            />
          </div>
          <div className="mt-1.5 text-[10px] text-gray-400">
            正常范围: &gt;{ACTIVITY_NORMAL.min}%
          </div>
        </div>
      </div>

      <div className="px-4 mt-4">
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-4 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-white text-sm font-semibold">
              蜂群活动声波
            </span>
            <span className="text-xs text-gray-400 font-mono">实时</span>
          </div>
          <WaveformCanvas
            data={hive.soundWaveData}
            activityLevel={hive.activityLevel}
            status={hive.status}
            height={130}
          />
          <div className="mt-2 text-xs text-gray-400">
            {hive.status === "critical"
              ? "⚠️ 声波异常，蜂群可能躁动或活动减弱"
              : hive.status === "warning"
                ? "⚡ 声波略有异常，建议观察"
                : "✓ 声波规律稳定，蜂群状态良好"}
          </div>
        </div>
      </div>

      <div className="px-4 mt-4">
        <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <ClipboardList className="w-4 h-4 text-honey-600" />
              <span className="font-semibold text-gray-800">产量记录</span>
            </div>
            <button
              onClick={() => setModalOpen(true)}
              className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-honey-500 text-white text-xs font-medium hover:bg-honey-600 active:scale-95 transition"
            >
              <Plus className="w-3.5 h-3.5" />
              录入
            </button>
          </div>

          <div className="px-4 py-3 bg-honey-50 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">今日总产量</span>
              <span className="text-xl font-bold font-mono text-honey-700">
                {todayTotal.toFixed(1)} kg
              </span>
            </div>
          </div>

          <div className="max-h-64 overflow-y-auto scrollbar-hide">
            {records.length === 0 ? (
              <div className="py-10 text-center text-gray-400">
                <div className="text-3xl mb-1">🍯</div>
                <div className="text-sm">暂无产量记录</div>
              </div>
            ) : (
              <ul className="divide-y divide-gray-100">
                {records.map((r) => (
                  <li
                    key={r.id}
                    className="px-4 py-3 flex items-center justify-between"
                  >
                    <div>
                      <div className="text-sm font-medium text-gray-700">
                        {r.date}
                      </div>
                      {r.note && (
                        <div className="text-xs text-gray-400 mt-0.5">
                          {r.note}
                        </div>
                      )}
                    </div>
                    <div className="text-lg font-bold font-mono text-honey-700">
                      {r.weight.toFixed(1)}
                      <span className="text-xs font-normal text-gray-400 ml-1">
                        kg
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      <button
        onClick={() => setModalOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gradient-to-br from-honey-500 to-honey-600 text-white shadow-xl shadow-honey-500/40 flex items-center justify-center hover:from-honey-600 hover:to-honey-700 active:scale-95 transition-all z-40"
        aria-label="录入产量"
      >
        <Plus className="w-7 h-7" />
      </button>

      <ProductionModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        preselectedHiveId={hive.id}
      />
    </div>
  );
}
