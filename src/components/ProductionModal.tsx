import { useState, useEffect } from "react";
import { X, Scale } from "lucide-react";
import { useHiveStore } from "@/store/hiveStore";

interface Props {
  open: boolean;
  onClose: () => void;
  preselectedHiveId?: string;
}

export default function ProductionModal({
  open,
  onClose,
  preselectedHiveId,
}: Props) {
  const hives = useHiveStore((s) => s.hives);
  const addRecord = useHiveStore((s) => s.addProductionRecord);

  const [hiveId, setHiveId] = useState("");
  const [weight, setWeight] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (open) {
      setHiveId(preselectedHiveId || hives[0]?.id || "");
      setWeight("");
      setNote("");
      setError("");
      setSuccess(false);
    }
  }, [open, preselectedHiveId, hives]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!hiveId) {
      setError("请选择蜂箱");
      return;
    }
    const w = parseFloat(weight);
    if (isNaN(w) || w < 0) {
      setError("请输入有效的产量数值");
      return;
    }
    addRecord({
      hiveId,
      date: new Date().toISOString().slice(0, 10),
      weight: w,
      note: note.trim() || undefined,
    });
    setSuccess(true);
    setTimeout(() => {
      onClose();
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden animate-[slideUp_0.25s_ease-out]">
        <div className="flex items-center justify-between px-5 py-4 bg-gradient-to-r from-honey-500 to-honey-600 text-white">
          <div className="flex items-center gap-2">
            <Scale className="w-5 h-5" />
            <h2 className="font-bold">录入蜂蜜产量</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/20 transition"
            aria-label="关闭"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {success ? (
            <div className="py-10 text-center">
              <div className="text-5xl mb-2">✅</div>
              <div className="text-lg font-semibold text-meadow-600">
                录入成功
              </div>
            </div>
          ) : (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  选择蜂箱
                </label>
                <select
                  value={hiveId}
                  onChange={(e) => setHiveId(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-honey-500 focus:bg-white text-base"
                >
                  {hives.map((h) => (
                    <option key={h.id} value={h.id}>
                      {h.id} - {h.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  今日产量 (kg)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    placeholder="例如 2.5"
                    className="w-full px-4 py-3 pr-12 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-honey-500 focus:bg-white font-mono text-lg"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">
                    kg
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  备注 <span className="text-gray-400 font-normal">(选填)</span>
                </label>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="例如：上午取蜜、花期开始等"
                  rows={2}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-honey-500 focus:bg-white resize-none text-base"
                />
              </div>

              {error && (
                <div className="text-sm text-red-500 bg-red-50 px-3 py-2 rounded-lg">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-honey-500 to-honey-600 text-white font-semibold rounded-xl shadow-lg hover:from-honey-600 hover:to-honey-700 active:scale-[0.98] transition-all"
              >
                提交记录
              </button>
            </>
          )}
        </form>
      </div>

      <style>{`
        @keyframes slideUp {
          from { transform: translateY(100%); opacity: 0.5; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
