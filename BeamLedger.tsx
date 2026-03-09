import { useCallback } from "react";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Plus, Save, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLang } from "@/hooks/useLang";

export interface ProductionEntry {
  id?: string;
  row_number: number;
  fabric_type: string;
  loom_numbers: string;
  running_looms: number;
  stock_looms: number;
  weft_type: string;
  weft_count: number;
  previous_mtrs: number;
  today_mtrs: number;
  total_mtrs: number;
  rejection_previous: number;
  rejection_rej: number;
  rejection_total: number;
  confidence_scores?: Record<string, number>;
  is_verified?: boolean;
}

export const emptyEntry = (rowNum: number): ProductionEntry => ({
  row_number: rowNum,
  fabric_type: "",
  loom_numbers: "",
  running_looms: 0,
  stock_looms: 0,
  weft_type: "",
  weft_count: 0,
  previous_mtrs: 0,
  today_mtrs: 0,
  total_mtrs: 0,
  rejection_previous: 0,
  rejection_rej: 0,
  rejection_total: 0,
});

interface Props {
  entries: ProductionEntry[];
  onChange: (entries: ProductionEntry[]) => void;
  onSave: () => void;
  saving?: boolean;
  reviewMode?: boolean;
}

export function ProductionTable({ entries, onChange, onSave, saving, reviewMode }: Props) {
  const { t } = useLang();

  const columns = [
    { key: "fabric_type", label: t("prod.fabricType"), type: "text" },
    { key: "loom_numbers", label: t("prod.loomNumbers"), type: "text" },
    { key: "running_looms", label: t("prod.running"), type: "number" },
    { key: "stock_looms", label: t("prod.stock"), type: "number" },
    { key: "weft_type", label: t("prod.weftType"), type: "text" },
    { key: "weft_count", label: t("prod.weftCount"), type: "number" },
    { key: "previous_mtrs", label: t("prod.prevMtrs"), type: "number" },
    { key: "today_mtrs", label: t("prod.todayMtrs"), type: "number" },
    { key: "total_mtrs", label: t("prod.totalMtrs"), type: "computed" },
    { key: "rejection_previous", label: t("prod.rejPrev"), type: "number" },
    { key: "rejection_rej", label: t("prod.rejToday"), type: "number" },
    { key: "rejection_total", label: t("prod.rejTotal"), type: "computed" },
  ] as const;

  const updateEntry = useCallback(
    (index: number, key: string, value: string | number) => {
      const updated = [...entries];
      const entry = { ...updated[index], [key]: value };
      entry.total_mtrs = Number(entry.previous_mtrs) + Number(entry.today_mtrs);
      entry.rejection_total = Number(entry.rejection_previous) + Number(entry.rejection_rej);
      updated[index] = entry;
      onChange(updated);
    },
    [entries, onChange]
  );

  const addRow = () => onChange([...entries, emptyEntry(entries.length + 1)]);
  const removeRow = (index: number) => onChange(entries.filter((_, i) => i !== index));

  const isLowConfidence = (entry: ProductionEntry, key: string) => {
    if (!reviewMode || !entry.confidence_scores) return false;
    const score = entry.confidence_scores[key];
    return score !== undefined && score < 0.7;
  };

  const isEmpty = (entry: ProductionEntry, key: string) => {
    const val = entry[key as keyof ProductionEntry];
    return reviewMode && (val === "" || val === 0 || val === null || val === undefined);
  };

  return (
    <div className="space-y-3">
      <div className="overflow-x-auto rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="w-10 text-center">#</TableHead>
              {columns.map((col) => (
                <TableHead key={col.key} className="min-w-[100px] text-xs">
                  {col.label}
                </TableHead>
              ))}
              <TableHead className="w-10" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {entries.map((entry, i) => (
              <TableRow key={i}>
                <TableCell className="text-center font-mono text-xs text-muted-foreground">
                  {i + 1}
                </TableCell>
                {columns.map((col) => (
                  <TableCell
                    key={col.key}
                    className={cn(
                      "p-1",
                      (isLowConfidence(entry, col.key) || (isEmpty(entry, col.key) && reviewMode)) &&
                        "low-confidence-cell"
                    )}
                  >
                    {col.type === "computed" ? (
                      <span className="block px-2 py-1 text-right font-mono text-sm font-semibold">
                        {col.key === "total_mtrs"
                          ? (Number(entry.previous_mtrs) + Number(entry.today_mtrs)).toLocaleString()
                          : (Number(entry.rejection_previous) + Number(entry.rejection_rej)).toLocaleString()}
                      </span>
                    ) : (
                      <Input
                        type={col.type}
                        value={entry[col.key as keyof ProductionEntry] as string | number}
                        onChange={(e) =>
                          updateEntry(i, col.key, col.type === "number" ? Number(e.target.value) : e.target.value)
                        }
                        className="h-8 border-0 bg-transparent text-sm shadow-none focus-visible:ring-1"
                        dir="ltr"
                      />
                    )}
                  </TableCell>
                ))}
                <TableCell className="p-1">
                  <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive" onClick={() => removeRow(i)}>
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" onClick={addRow}>
          <Plus className="mr-1 h-4 w-4" /> {t("prod.addRow")}
        </Button>
        <Button size="sm" onClick={onSave} disabled={saving}>
          <Save className="mr-1 h-4 w-4" /> {saving ? t("prod.saving") : t("prod.save")}
        </Button>
        {reviewMode && (
          <span className="ml-auto flex items-center gap-1 text-xs text-muted-foreground">
            <span className="inline-block h-3 w-3 rounded-sm border border-warning bg-warning/20" />
            {t("prod.verifyYellow")}
          </span>
        )}
      </div>
    </div>
  );
}
