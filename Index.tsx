import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { ProductionEntry } from "@/components/ProductionTable";
import { useToast } from "@/hooks/use-toast";

export function useProductionData(date?: string) {
  const [entries, setEntries] = useState<ProductionEntry[]>([]);
  const [reportId, setReportId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();

  const targetDate = date || new Date().toISOString().split("T")[0];

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      // Get or create report for the date
      let { data: report } = await supabase
        .from("production_reports")
        .select("id")
        .eq("date", targetDate)
        .maybeSingle();

      if (!report) {
        const { data: newReport, error } = await supabase
          .from("production_reports")
          .insert({ date: targetDate })
          .select("id")
          .single();
        if (error) throw error;
        report = newReport;
      }

      setReportId(report!.id);

      const { data: rows, error } = await supabase
        .from("production_entries")
        .select("*")
        .eq("report_id", report!.id)
        .order("row_number");

      if (error) throw error;

      if (rows && rows.length > 0) {
        setEntries(
          rows.map((r) => ({
            id: r.id,
            row_number: r.row_number,
            fabric_type: r.fabric_type || "",
            loom_numbers: r.loom_numbers || "",
            running_looms: r.running_looms || 0,
            stock_looms: r.stock_looms || 0,
            weft_type: r.weft_type || "",
            weft_count: Number(r.weft_count) || 0,
            previous_mtrs: Number(r.previous_mtrs) || 0,
            today_mtrs: Number(r.today_mtrs) || 0,
            total_mtrs: Number(r.total_mtrs) || 0,
            rejection_previous: Number(r.rejection_previous) || 0,
            rejection_rej: Number(r.rejection_rej) || 0,
            rejection_total: Number(r.rejection_total) || 0,
            confidence_scores: (r.confidence_scores as Record<string, number>) || {},
            is_verified: r.is_verified || false,
          }))
        );
      } else {
        // Start with one empty row
        setEntries([
          {
            row_number: 1,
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
          },
        ]);
      }
    } catch (err) {
      console.error(err);
      toast({ title: "خرابی", description: "ڈیٹا لوڈ نہیں ہو سکا", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  }, [targetDate, toast]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const saveEntries = useCallback(async () => {
    if (!reportId) return;
    setSaving(true);
    try {
      // Delete existing entries
      await supabase.from("production_entries").delete().eq("report_id", reportId);

      // Insert all entries
      const rows = entries.map((e, i) => ({
        report_id: reportId,
        row_number: i + 1,
        fabric_type: e.fabric_type,
        loom_numbers: e.loom_numbers,
        running_looms: e.running_looms,
        stock_looms: e.stock_looms,
        weft_type: e.weft_type,
        weft_count: e.weft_count,
        previous_mtrs: e.previous_mtrs,
        today_mtrs: e.today_mtrs,
        rejection_previous: e.rejection_previous,
        rejection_rej: e.rejection_rej,
        confidence_scores: e.confidence_scores || {},
        is_verified: e.is_verified || false,
      }));

      const { error } = await supabase.from("production_entries").insert(rows);
      if (error) throw error;

      toast({ title: "محفوظ ہو گیا", description: "پروڈکشن ڈیٹا کامیابی سے محفوظ ہو گیا" });
      await fetchData();
    } catch (err) {
      console.error(err);
      toast({ title: "خرابی", description: "ڈیٹا محفوظ نہیں ہو سکا", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  }, [reportId, entries, toast, fetchData]);

  const stats = {
    totalLooms: entries.reduce((s, e) => s + e.running_looms + e.stock_looms, 0),
    runningLooms: entries.reduce((s, e) => s + e.running_looms, 0),
    todayProduction: entries.reduce((s, e) => s + Number(e.today_mtrs), 0),
    efficiency:
      entries.length > 0
        ? (entries.reduce((s, e) => s + Number(e.today_mtrs), 0) /
            Math.max(entries.reduce((s, e) => s + e.running_looms, 0) * 100, 1)) *
          100
        : 0,
  };

  return { entries, setEntries, loading, saving, saveEntries, stats, reportId };
}
