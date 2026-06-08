import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import OverviewPage from "@/pages/OverviewPage";
import HiveDetailPage from "@/pages/HiveDetailPage";
import { useHiveStore } from "@/store/hiveStore";

export default function App() {
  const updateHiveData = useHiveStore((s) => s.updateHiveData);

  useEffect(() => {
    const interval = setInterval(() => {
      updateHiveData();
    }, 4000);
    return () => clearInterval(interval);
  }, [updateHiveData]);

  return (
    <div className="min-h-screen">
      <Routes>
        <Route path="/" element={<OverviewPage />} />
        <Route path="/hive/:id" element={<HiveDetailPage />} />
      </Routes>
    </div>
  );
}
