import { useProductionData } from "@/hooks/useProductionData";
import { ProductionTable } from "@/components/ProductionTable";
import { useLang } from "@/hooks/useLang";
import { Loader2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const ProductionLedger = () => {
  const { entries, setEntries, loading, saving, saveEntries } = useProductionData();
  const { t, dir } = useLang();

  if (loading) {
    return (
      <div className="flex h-48 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <ProductionTable entries={entries} onChange={setEntries} onSave={saveEntries} saving={saving} />
      <div className="flex flex-wrap items-center gap-6 rounded-xl border bg-muted/50 p-4 text-base font-medium" dir={dir}>
        <span>{dir === "rtl" ? "کل لوم" : "Total Looms"}: <strong>{entries.reduce((s, e) => s + e.running_looms + e.stock_looms, 0)}</strong></span>
        <span>{dir === "rtl" ? "چلتے لوم" : "Running"}: <strong>{entries.reduce((s, e) => s + e.running_looms, 0)}</strong></span>
        <span>{dir === "rtl" ? "آج کل میٹر" : "Today's Total"}: <strong>{entries.reduce((s, e) => s + Number(e.today_mtrs), 0).toLocaleString()} m</strong></span>
      </div>
    </div>
  );
};

export default ProductionLedger;
