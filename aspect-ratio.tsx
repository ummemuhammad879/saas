import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useLang } from "@/hooks/useLang";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Save, Loader2, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface YarnRow extends Record<string, unknown> {
  id?: string;
  date: string;
  yarn_type: string;
  yarn_count: string;
  color: string;
  received_kg: number;
  used_kg: number;
  supplier: string;
  notes: string;
}

const emptyRow = (): YarnRow => ({
  date: new Date().toISOString().slice(0, 10),
  yarn_type: "",
  yarn_count: "",
  color: "",
  received_kg: 0,
  used_kg: 0,
  supplier: "",
  notes: "",
});

const YarnLedger = () => {
  const { dir } = useLang();
  const { toast } = useToast();
  const [rows, setRows] = useState<YarnRow[]>([emptyRow()]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const { data } = await supabase.from("yarn_inventory").select("*").order("date", { ascending: false });
      if (data && data.length > 0) setRows(data as YarnRow[]);
      setLoading(false);
    };
    load();
  }, []);

  const update = (i: number, field: keyof YarnRow, val: string | number) => {
    setRows((prev) => prev.map((r, idx) => (idx === i ? { ...r, [field]: val } : r)));
  };

  const addRow = () => setRows((prev) => [...prev, emptyRow()]);
  const removeRow = (i: number) => setRows((prev) => prev.filter((_, idx) => idx !== i));

  const save = async () => {
    setSaving(true);
    try {
      await supabase.from("yarn_inventory").delete().neq("id", "00000000-0000-0000-0000-000000000000");
      const toInsert = rows.map(({ id, ...r }) => r);
      const { error } = await supabase.from("yarn_inventory").insert(toInsert);
      if (error) throw error;
      const { data } = await supabase.from("yarn_inventory").select("*").order("date", { ascending: false });
      if (data) setRows(data as YarnRow[]);
      toast({ title: dir === "rtl" ? "محفوظ ہو گیا" : "Saved", description: dir === "rtl" ? "دھاگے کا ریکارڈ محفوظ ہو گیا" : "Yarn record saved" });
    } catch {
      toast({ title: dir === "rtl" ? "خرابی" : "Error", variant: "destructive" });
    }
    setSaving(false);
  };

  const cols = [
    { key: "date", label: dir === "rtl" ? "تاریخ" : "Date", type: "date" },
    { key: "yarn_type", label: dir === "rtl" ? "دھاگے کی قسم" : "Yarn Type", type: "text" },
    { key: "yarn_count", label: dir === "rtl" ? "نمبر" : "Count/Ne", type: "text" },
    { key: "color", label: dir === "rtl" ? "رنگ" : "Color", type: "text" },
    { key: "received_kg", label: dir === "rtl" ? "موصول (کلو)" : "Received (kg)", type: "number" },
    { key: "used_kg", label: dir === "rtl" ? "استعمال (کلو)" : "Used (kg)", type: "number" },
    { key: "supplier", label: dir === "rtl" ? "سپلائر" : "Supplier", type: "text" },
    { key: "notes", label: dir === "rtl" ? "نوٹ" : "Notes", type: "text" },
  ];

  // Summary
  const totalReceived = rows.reduce((s, r) => s + Number(r.received_kg), 0);
  const totalUsed = rows.reduce((s, r) => s + Number(r.used_kg), 0);
  const balance = totalReceived - totalUsed;

  if (loading) return <div className="flex h-48 items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle dir={dir} className="text-xl">
            {dir === "rtl" ? "دھاگے کا کھاتا" : "Yarn Inventory Ledger"}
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
                <TableHead className="px-3 py-3 text-sm font-bold">{dir === "rtl" ? "بقیہ (کلو)" : "Balance (kg)"}</TableHead>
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
                        onChange={(e) => update(i, c.key as keyof YarnRow, c.type === "number" ? Number(e.target.value) : e.target.value)}
                        className="h-9 min-w-[90px] border-0 bg-transparent text-sm focus-visible:ring-1"
                      />
                    </TableCell>
                  ))}
                  <TableCell className="px-3 py-1 font-semibold text-accent">
                    {(Number(row.received_kg) - Number(row.used_kg)).toFixed(1)}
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
        <span>{dir === "rtl" ? "کل موصول" : "Total Received"}: <strong>{totalReceived.toFixed(1)} kg</strong></span>
        <span>{dir === "rtl" ? "کل استعمال" : "Total Used"}: <strong>{totalUsed.toFixed(1)} kg</strong></span>
        <span className="text-accent">{dir === "rtl" ? "موجودہ بقیہ" : "Balance"}: <strong>{balance.toFixed(1)} kg</strong></span>
      </div>
    </div>
  );
};

export default YarnLedger;
