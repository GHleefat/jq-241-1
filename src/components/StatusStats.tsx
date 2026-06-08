import { useHiveStore } from "@/store/hiveStore";
import { Box, Activity, AlertTriangle } from "lucide-react";

export default function StatusStats() {
  const counts = useHiveStore((s) => s.getStatusCounts());
  const total = counts.normal + counts.warning + counts.critical;

  return (
    <div className="bg-gradient-to-br from-honey-500 via-honey-600 to-honey-700 rounded-2xl p-5 shadow-lg text-white">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🐝</span>
          <h1 className="text-lg font-bold tracking-wide">蜂箱监测中心</h1>
        </div>
        <span className="text-xs bg-white/20 px-2 py-1 rounded-full backdrop-blur">
          共 {total} 箱
        </span>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="bg-white/15 backdrop-blur rounded-xl p-3 text-center">
          <div className="flex items-center justify-center gap-1 text-honey-100 text-xs mb-1">
            <Box className="w-3.5 h-3.5" />
            <span>正常</span>
          </div>
          <div className="text-3xl font-bold font-mono">{counts.normal}</div>
        </div>
        <div className="bg-white/15 backdrop-blur rounded-xl p-3 text-center">
          <div className="flex items-center justify-center gap-1 text-honey-100 text-xs mb-1">
            <Activity className="w-3.5 h-3.5" />
            <span>警告</span>
          </div>
          <div className="text-3xl font-bold font-mono">{counts.warning}</div>
        </div>
        <div className="bg-white/15 backdrop-blur rounded-xl p-3 text-center">
          <div className="flex items-center justify-center gap-1 text-honey-100 text-xs mb-1">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>异常</span>
          </div>
          <div className="text-3xl font-bold font-mono animate-pulse-slow">
            {counts.critical}
          </div>
        </div>
      </div>
    </div>
  );
}
