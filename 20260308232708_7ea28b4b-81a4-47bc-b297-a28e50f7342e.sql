import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { useLang } from "@/hooks/useLang";
import { LayoutDashboard, GitBranch, Layers3, Wrench } from "lucide-react";
import ProductionLedger from "@/components/ledger/ProductionLedger";
import BeamLedger from "@/components/ledger/BeamLedger";
import YarnLedger from "@/components/ledger/YarnLedger";
import SparePartsLedger from "@/components/ledger/SparePartsLedger";

const Ledger = () => {
  const { t, dir } = useLang();
  const [tab, setTab] = useState("production");

  const tabs = [
    { value: "production", labelUr: "پروڈکشن", labelEn: "Production", icon: LayoutDashboard },
    { value: "beam", labelUr: "بیم", labelEn: "Beams", icon: GitBranch },
    { value: "yarn", labelUr: "دھاگہ", labelEn: "Yarn", icon: Layers3 },
    { value: "parts", labelUr: "پرزے", labelEn: "Spare Parts", icon: Wrench },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="container space-y-6 px-4 py-6">
        <div dir={dir}>
          <h1 className="text-3xl font-bold">{dir === "rtl" ? "کھاتا / لیجر" : "Factory Ledger"}</h1>
          <p className="mt-1 text-base text-muted-foreground">
            {dir === "rtl"
              ? "پروڈکشن، بیم، دھاگہ اور پرزوں کا مکمل حساب"
              : "Complete records for production, beams, yarn and spare parts"}
          </p>
        </div>

        <Tabs value={tab} onValueChange={setTab}>
          <TabsList className="flex h-auto w-full flex-wrap gap-1 rounded-xl bg-muted p-1.5">
            {tabs.map(({ value, labelUr, labelEn, icon: Icon }) => (
              <TabsTrigger
                key={value}
                value={value}
                className="flex flex-1 items-center gap-2 rounded-lg px-4 py-3 text-base font-semibold data-[state=active]:bg-background data-[state=active]:shadow"
              >
                <Icon className="h-5 w-5 shrink-0" />
                <span>{dir === "rtl" ? labelUr : labelEn}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="production" className="mt-6">
            <ProductionLedger />
          </TabsContent>
          <TabsContent value="beam" className="mt-6">
            <BeamLedger />
          </TabsContent>
          <TabsContent value="yarn" className="mt-6">
            <YarnLedger />
          </TabsContent>
          <TabsContent value="parts" className="mt-6">
            <SparePartsLedger />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Ledger;
