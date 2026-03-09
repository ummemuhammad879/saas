import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Factory, TrendingUp, AlertTriangle, Gauge } from "lucide-react";
import { useLang } from "@/hooks/useLang";

interface StatsProps {
  totalLooms: number;
  runningLooms: number;
  todayProduction: number;
  efficiency: number;
}

export function DashboardStats({ totalLooms, runningLooms, todayProduction, efficiency }: StatsProps) {
  const { t } = useLang();

  const stats = [
    {
      title: t("stat.totalLooms"),
      value: totalLooms,
      icon: Factory,
      description: `${runningLooms} ${t("stat.running")}`,
    },
    {
      title: t("stat.runningLooms"),
      value: runningLooms,
      icon: TrendingUp,
      description: `${totalLooms - runningLooms} ${t("stat.stopped")}`,
    },
    {
      title: t("stat.todayProd"),
      value: `${todayProduction.toLocaleString()} ${t("stat.meters")}`,
      icon: Gauge,
      description: t("stat.todayMeters"),
    },
    {
      title: t("stat.efficiency"),
      value: `${efficiency.toFixed(1)}%`,
      icon: AlertTriangle,
      description: efficiency >= 80 ? t("stat.good") : t("stat.needsImprovement"),
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">{stat.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
