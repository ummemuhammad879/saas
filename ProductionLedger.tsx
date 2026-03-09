import { ProductionTable, type ProductionEntry } from "./ProductionTable";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, CheckCircle } from "lucide-react";
import { useLang } from "@/hooks/useLang";

interface Props {
  entries: ProductionEntry[];
  onChange: (entries: ProductionEntry[]) => void;
  onSave: () => void;
  saving?: boolean;
}

export function ReviewModeTable({ entries, onChange, onSave, saving }: Props) {
  const { t } = useLang();

  const lowConfidenceCount = entries.reduce((count, entry) => {
    if (!entry.confidence_scores) return count;
    return count + Object.values(entry.confidence_scores).filter((s) => s < 0.7).length;
  }, 0);

  const unverifiedCount = entries.filter((e) => !e.is_verified).length;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="outline" className="gap-1 border-warning text-warning">
          <AlertTriangle className="h-3 w-3" />
          {lowConfidenceCount} {t("review.lowConfidence")}
        </Badge>
        <Badge variant="outline" className="gap-1">
          {unverifiedCount > 0 ? (
            <>
              <AlertTriangle className="h-3 w-3" />
              {unverifiedCount} {t("review.unverifiedRows")}
            </>
          ) : (
            <>
              <CheckCircle className="h-3 w-3 text-success" />
              {t("review.allVerified")}
            </>
          )}
        </Badge>
      </div>
      <ProductionTable entries={entries} onChange={onChange} onSave={onSave} saving={saving} reviewMode />
    </div>
  );
}
