import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import StatusStats from "@/components/StatusStats";
import HiveCard from "@/components/HiveCard";
import ProductionModal from "@/components/ProductionModal";
import { useHiveStore } from "@/store/hiveStore";
import type { HiveStatus } from "@/types";
import { Plus } from "lucide-react";

type Filter = "all" | HiveStatus;

const filterOptions: { value: Filter; label: string; countKey?: HiveStatus }[] =
  [
    { value: "all", label: "全部" },
    { value: "critical", label: "异常" },
    { value: "warning", label: "警告" },
    { value: "normal", label: "正常" },
  ];

export default function OverviewPage() {
  const navigate = useNavigate();
  const hives = useHiveStore((s) => s.hives);
  const counts = useHiveStore((s) => s.getStatusCounts());
  const [filter, setFilter] = useState<Filter>("all");
  const [modalOpen, setModalOpen] = useState(false);

  const filteredHives = useMemo(() => {
    const sorted = [...hives].sort((a, b) => {
      const order: Record<HiveStatus, number> = {
        critical: 0,
        warning: 1,
        normal: 2,
      };
      return order[a.status] - order[b.status];
    });
    if (filter === "all") return sorted;
    return sorted.filter((h) => h.status === filter);
  }, [hives, filter]);

  const getCount = (v: Filter) => {
    if (v === "all") return hives.length;
    return counts[v];
  };

  return (
    <div className="min-h-screen pb-24">
      <div className="px-4 pt-4">
        <StatusStats />
      </div>

      <div className="px-4 mt-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-bold text-gray-800">蜂箱列表</h2>
          <span className="text-xs text-gray-400">异常蜂箱置顶显示</span>
        </div>

        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1 -mx-1 px-1">
          {filterOptions.map((opt) => {
            const active = filter === opt.value;
            const count = getCount(opt.value);
            return (
              <button
                key={opt.value}
                onClick={() => setFilter(opt.value)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                  active
                    ? "bg-honey-500 text-white shadow-md shadow-honey-500/30"
                    : "bg-white text-gray-600 border border-gray-200 hover:border-honey-400"
                }`}
              >
                {opt.label}
                <span
                  className={`text-xs font-mono px-1.5 py-0.5 rounded-full ${
                    active ? "bg-white/25" : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="px-4 mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
        {filteredHives.map((hive) => (
          <HiveCard
            key={hive.id}
            hive={hive}
            onClick={() => navigate(`/hive/${hive.id}`)}
          />
        ))}
        {filteredHives.length === 0 && (
          <div className="col-span-full text-center py-16 text-gray-400">
            <div className="text-5xl mb-2">🍯</div>
            <div>该分类下暂无蜂箱</div>
          </div>
        )}
      </div>

      <button
        onClick={() => setModalOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gradient-to-br from-honey-500 to-honey-600 text-white shadow-xl shadow-honey-500/40 flex items-center justify-center hover:from-honey-600 hover:to-honey-700 active:scale-95 transition-all z-40"
        aria-label="录入产量"
      >
        <Plus className="w-7 h-7" />
      </button>

      <ProductionModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
