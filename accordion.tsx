import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useLang } from "@/hooks/useLang";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Save, Loader2, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface BeamRow extends Record<string, unknown> {
  id?: string;
  date: string;
  beam_number: string;
  fabric_type: string;
  warp_count: string;
  total_ends: number;
  sized_at_factory: number;
  beam_on_loom: number;
  without_sizing: number;
  status: string;
  notes: string;
}

const emptyRow = (): BeamRow => ({
  date: new Date().toISOString().slice(0, 10),
  beam_number: "",
  fabric_type: "",
  warp_count: "",
  total_ends: 0,
  sized_at_factory: 0,
  beam_on_loom: 0,
  without_sizing: 0,
  status: "available",
  notes: "",
});

const BeamLedger = () => {
  const { dir } = useLang();
  const { toast } = useToast();
  const [rows, setRows] = useState<BeamRow[]>([emptyRow()]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const { data } = await supabase.from("beam_register").select("*").order("date", { ascending: false });
      if (data && data.length > 0) setRows(data as BeamRow[]);
      setLoading(false);
    };
    load();
  }, []);

  const update = (i: number, field: keyof BeamRow, val: string | number) => {
    setRows((prev) => prev.map((r, idx) => (idx === i ? { ...r, [field]: val } : r)));
  };

  const addRow = () => setRows((prev) => [...prev, emptyRow()]);

  const removeRow = (i: number) => setRows((prev) => prev.filter((_, idx) => idx !== i));

  const save = async () => {
    setSaving(true);
    try {
      // Delete all and re-insert (simple approach)
      await supabase.from("beam_register").delete().neq("id", "00000000-0000-0000-0000-000000000000");
      const toInsert = rows.map(({ id, ...r }) => r);
      const { error } = await supabase.from("beam_register").insert(toInsert);
      if (error) throw error;
      // Reload
      const { data } = await supabase.from("beam_register").select("*").order("date", { ascending: false });
      if (data) setRows(data as BeamRow[]);
      toast({ title: dir === "rtl" ? "محفوظ ہو گیا" : "Saved", description: dir === "rtl" ? "بیم ریکارڈ محفوظ ہو گیا" : "Beam register saved" });
    } catch {
      toast({ title: dir === "rtl" ? "خرابی" : "Error", variant: "destructive" });
    }
    setSaving(false);
  };

  const cols = [
    { key: "date", label: dir === "rtl" ? "تاریخ" : "Date", type: "date" },
    { key: "beam_number", label: dir === "rtl" ? "بیم نمبر" : "Beam No", type: "text" },
    { key: "fabric_type", label: dir === "rtl" ? "کپڑے کی قسم" : "Fabric Type", type: "text" },
    { key: "warp_count", label: dir === "rtl" ? "تانے کا نمبر" : "Warp Count", type: "text" },
    { key: "total_ends", label: dir === "rtl" ? "کل تار" : "Total Ends", type: "number" },
    { key: "sized_at_factory", label: dir === "rtl" ? "سائزنگ (فیکٹری)" : "Sized (Factory)", type: "number" },
    { key: "beam_on_loom", label: dir === "rtl" ? "لوم پر بیم" : "On Loom", type: "number" },
    { key: "without_sizing", label: dir === "rtl" ? "بغیر سائزنگ" : "Without Sizing", type: "number" },
    { key: "status", label: dir === "rtl" ? "حال" : "Status", type: "text" },
    { key: "notes", label: dir === "rtl" ? "نوٹ" : "Notes", type: "text" },
  ];

  if (loading) return <div className="flex h-48 items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle dir={dir} className="text-xl">
          {dir === "rtl" ? "بیم رجسٹر" : "Beam Register"}
        </CardTitle>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={addRow}>
            <Plus className="mr-1 h-4 w-4" />
            {dir === "rtl" ? "نئی قطار" : "Add Row"}
          </Button>
          <Button size="sm" onClick={save} disabled={saving}>
            {saving ? <Loader2 className="mr-1 h-4 w-4 animate-spin" /> : <Save className="mr-1 h-4 w-4" />}
            {dir === "rtl" ? "محفوظ کریں" : "Save"}
          </Button>
        </div>
      </CardHeader>
      <CardContent className="overflow-x-auto p-0">
        <Table dir={dir}>
          <TableHeader>
            <TableRow className="bg-muted/60">
              {cols.map((c) => (
                <TableHead key={c.key} className="whitespace-nowrap px-3 py-3 text-sm font-bold">{c.label}</TableHead>
              ))}
              <TableHead className="px-3 py-3"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row, i) => (
              <TableRow key={i}>
                {cols.map((c) => (
                  <TableCell key={c.key} className="p-1">
                    <Input
                      type={c.type}
                      value={String((row as Record<string, unknown>)[c.key] ?? "")}
                      onChange={(e) => update(i, c.key as keyof BeamRow, c.type === "number" ? Number(e.target.value) : e.target.value)}
                      className="h-9 min-w-[90px] border-0 bg-transparent text-sm focus-visible:ring-1"
                    />
                  </TableCell>
                ))}
                <TableCell className="p-1">
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => removeRow(i)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export default BeamLedger;
