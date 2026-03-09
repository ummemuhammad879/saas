import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useLang } from "@/hooks/useLang";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Save, Loader2, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface PartRow extends Record<string, unknown> {
  id?: string;
  date: string;
  part_name: string;
  part_number: string;
  category: string;
  quantity_in: number;
  quantity_out: number;
  unit: string;
  supplier: string;
  notes: string;
}

const emptyRow = (): PartRow => ({
  date: new Date().toISOString().slice(0, 10),
  part_name: "",
  part_number: "",
  category: "",
  quantity_in: 0,
  quantity_out: 0,
  unit: "pcs",
  supplier: "",
  notes: "",
});

const SparePartsLedger = () => {
  const { dir } = useLang();
  const { toast } = useToast();
  const [rows, setRows] = useState<PartRow[]>([emptyRow()]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const { data } = await supabase.from("spare_parts").select("*").order("date", { ascending: false });
      if (data && data.length > 0) setRows(data as PartRow[]);
      setLoading(false);
    };
    load();
  }, []);

  const update = (i: number, field: keyof PartRow, val: string | number) => {
    setRows((prev) => prev.map((r, idx) => (idx === i ? { ...r, [field]: val } : r)));
  };

  const addRow = () => setRows((prev) => [...prev, emptyRow()]);
  const removeRow = (i: number) => setRows((prev) => prev.filter((_, idx) => idx !== i));

  const save = async () => {
    setSaving(true);
    try {
      await supabase.from("spare_parts").delete().neq("id", "00000000-0000-0000-0000-000000000000");
      const toInsert = rows.map(({ id, ...r }) => r);
      const { error } = await supabase.from("spare_parts").insert(toInsert);
      if (error) throw error;
      const { data } = await supabase.from("spare_parts").select("*").order("date", { ascending: false });
      if (data) setRows(data as PartRow[]);
      toast({ title: dir === "rtl" ? "محفوظ ہو گیا" : "Saved", description: dir === "rtl" ? "پرزوں کا ریکارڈ محفوظ ہو گیا" : "Spare parts record saved" });
    } catch {
      toast({ title: dir === "rtl" ? "خرابی" : "Error", variant: "destructive" });
    }
    setSaving(false);
  };

  const cols = [
    { key: "date", label: dir === "rtl" ? "تاریخ" : "Date", type: "date" },
    { key: "part_name", label: dir === "rtl" ? "پرزے کا نام" : "Part Name", type: "text" },
    { key: "part_number", label: dir === "rtl" ? "پارٹ نمبر" : "Part No", type: "text" },
    { key: "category", label: dir === "rtl" ? "قسم" : "Category", type: "text" },
    { key: "quantity_in", label: dir === "rtl" ? "آمد" : "In", type: "number" },
    { key: "quantity_out", label: dir === "rtl" ? "اخراج" : "Out", type: "number" },
    { key: "unit", label: dir === "rtl" ? "اکائی" : "Unit", type: "text" },
    { key: "supplier", label: dir === "rtl" ? "سپلائر" : "Supplier", type: "text" },
    { key: "notes", label: dir === "rtl" ? "نوٹ" : "Notes", type: "text" },
  ];

  const totalIn = rows.reduce((s, r) => s + Number(r.quantity_in), 0);
  const totalOut = rows.reduce((s, r) => s + Number(r.quantity_out), 0);

  if (loading) return <div className="flex h-48 items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle dir={dir} className="text-xl">
            {dir === "rtl" ? "پرزوں کا کھاتا" : "Spare Parts Ledger"}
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
                <TableHead className="px-3 py-3 text-sm font-bold">{dir === "rtl" ? "بقیہ" : "Balance"}</TableHead>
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
                        onChange={(e) => update(i, c.key as keyof PartRow, c.type === "number" ? Number(e.target.value) : e.target.value)}
                        className="h-9 min-w-[80px] border-0 bg-transparent text-sm focus-visible:ring-1"
                      />
                    </TableCell>
                  ))}
                  <TableCell className="px-3 py-1 font-semibold text-accent">
                    {Number(row.quantity_in) - Number(row.quantity_out)} {row.unit}
                  </TableCell>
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

      <div className="flex flex-wrap gap-6 rounded-xl border bg-muted/50 p-4 text-base font-medium" dir={dir}>
        <span>{dir === "rtl" ? "کل آمد" : "Total In"}: <strong>{totalIn}</strong></span>
        <span>{dir === "rtl" ? "کل اخراج" : "Total Out"}: <strong>{totalOut}</strong></span>
        <span className="text-accent">{dir === "rtl" ? "موجودہ بقیہ" : "Balance"}: <strong>{totalIn - totalOut}</strong></span>
      </div>
    </div>
  );
};

export default SparePartsLedger;
