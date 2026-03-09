import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, Table2, ScanLine, Mic, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLang } from "@/hooks/useLang";
import { Button } from "@/components/ui/button";

export function Navigation() {
  const location = useLocation();
  const { t, lang, setLang } = useLang();

  const navItems = [
    { path: "/", label: t("nav.dashboard"), icon: LayoutDashboard },
    { path: "/production", label: t("nav.production"), icon: Table2 },
    { path: "/ledger", label: lang === "ur" ? "کھاتا" : "Ledger", icon: BookOpen },
    { path: "/scan", label: t("nav.scan"), icon: ScanLine },
    { path: "/voice", label: t("nav.voice"), icon: Mic },
  ];

  return (
    <nav className="border-b bg-card">
      <div className="container flex h-14 items-center gap-1 px-4">
        <Link to="/" className="mr-6 flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <Table2 className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="hidden text-lg font-bold sm:inline-block">
            {t("nav.title")}
          </span>
        </Link>
        <div className="flex items-center gap-1">
          {navItems.map(({ path, label, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              className={cn(
                "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                location.pathname === path
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <Icon className="h-4 w-4" />
              <span className="hidden sm:inline">{label}</span>
            </Link>
          ))}
        </div>

        {/* Language Switcher */}
        <div className="ml-auto flex items-center gap-1 rounded-lg border bg-muted p-0.5">
          <Button
            variant={lang === "ur" ? "default" : "ghost"}
            size="sm"
            className="h-7 px-2 text-xs"
            onClick={() => setLang("ur")}
          >
            اردو
          </Button>
          <Button
            variant={lang === "en" ? "default" : "ghost"}
            size="sm"
            className="h-7 px-2 text-xs"
            onClick={() => setLang("en")}
          >
            EN
          </Button>
        </div>
      </div>
    </nav>
  );
}
