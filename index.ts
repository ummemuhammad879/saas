import { Navigation } from "@/components/Navigation";
import { DashboardStats } from "@/components/DashboardStats";
import { useProductionData } from "@/hooks/useProductionData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Loader2 } from "lucide-react";
import { useLang } from "@/hooks/useLang";

const Index = () => {
  const { entries, loading, stats } = useProductionData();
  const { t, dir } = useLang();

  const chartData = entries
    .filter((e) => e.loom_numbers)
    .map((e) => ({
      name: e.fabric_type || `Row ${e.row_number}`,
      [t("dash.today")]: Number(e.today_mtrs),
      [t("dash.previous")]: Number(e.previous_mtrs),
    }));

  if (loading) {
    return (
      <div className="min-h-screen">
        <Navigation />
        <div className="flex h-[60vh] items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="container space-y-6 px-4 py-6">
        <div dir={dir}>
          <h1 className="text-2xl font-bold">{t("dash.title")}</h1>
          <p className="text-sm text-muted-foreground">{t("dash.subtitle")}</p>
        </div>
        <DashboardStats {...stats} />
        <Card>
          <CardHeader>
            <CardTitle dir={dir}>{t("dash.chart")}</CardTitle>
          </CardHeader>
          <CardContent>
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="name" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip />
                  <Bar dataKey={t("dash.today")} fill="hsl(215, 80%, 48%)" radius={[4, 4, 0, 0]} />
                  <Bar dataKey={t("dash.previous")} fill="hsl(160, 60%, 40%)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p className="py-10 text-center text-muted-foreground">{t("dash.noData")}</p>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Index;
