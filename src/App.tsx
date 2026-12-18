import { useEffect, useRef, useState } from "react";
import { RefreshCw, RotateCcw, ShieldCheck, X } from "lucide-react";
import { I18nProvider, useI18n } from "./i18n";
import { AppProvider, useApp } from "./store";
import { AboutModal, BrandMark, Header, Sidebar, StatusBar, Toasts } from "./components/Shell";
import { Dashboard } from "./pages/Dashboard";
import { Appearance } from "./pages/Appearance";
import { Themes } from "./pages/Themes";
import { Performance } from "./pages/Performance";
import { Debloat } from "./pages/Debloat";
import { Backup } from "./pages/Backup";
import type { TabKey } from "./nav";
import { Button } from "./components/ui";
import { cn } from "./utils/cn";

function Workspace() {
  const { t, dir } = useI18n();
  const { explorerRestarting, pendingCount, restartExplorer } = useApp();
  const [tab, setTab] = useState<TabKey>("dashboard");
  const [bannerHidden, setBannerHidden] = useState(false);
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    setBannerHidden(false);
  }, [tab]);

  const page = () => {
    switch (tab) {
      case "appearance":
        return <Appearance />;
      case "themes":
        return <Themes />;
      case "performance":
        return <Performance />;
      case "debloat":
        return <Debloat />;
      case "backup":
        return <Backup />;
      default:
        return <Dashboard onNavigate={setTab} />;
    }
  };

  return (
    <div dir={dir} className="app-bg relative flex h-[100dvh] flex-col overflow-hidden">
      <Header activeTab={tab} onNavigate={setTab} />

      <div className="relative z-10 flex min-h-0 flex-1">
        <Sidebar activeTab={tab} onNavigate={setTab} />

        <main ref={mainRef} className="scroll-area relative min-w-0 flex-1">
          {pendingCount > 0 && !bannerHidden && (
            <div className="sticky top-0 z-20 border-b border-[color-mix(in_srgb,var(--warn)_24%,var(--border))] bg-[color-mix(in_srgb,var(--bg)_82%,transparent)] px-3 py-2 backdrop-blur-xl">
              <div className="mx-auto flex max-w-[1360px] flex-wrap items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-md border border-[color-mix(in_srgb,var(--warn)_30%,transparent)] bg-[var(--warn-soft)] text-[var(--warn)]">
                  <RotateCcw className="h-3 w-3" />
                </span>
                <span className="text-[10.5px] font-bold text-[var(--warn)]">
                  {t("st.pendingBanner", { count: pendingCount })}
                </span>
                <div className="ms-auto flex items-center gap-1.5">
                  <Button size="sm" variant="secondary" onClick={() => setBannerHidden(true)}>
                    {t("common.later")}
                  </Button>
                  <Button size="sm" variant="primary" onClick={restartExplorer} loading={explorerRestarting}>
                    <RefreshCw className="h-3 w-3" /> {t("common.restartNow")}
                  </Button>
                  <button
                    type="button"
                    onClick={() => setBannerHidden(true)}
                    className="grid h-6 w-6 place-items-center rounded-md text-[var(--faint)] hover:bg-[var(--hover)] hover:text-[var(--text)]"
                    aria-label={t("common.close")}
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </div>
          )}

          <div key={tab} className="animate-fade">
            {page()}
          </div>

          <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-2 px-4 pb-5 text-[9px] text-[var(--faint)]">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-2.5 w-2.5 text-[var(--accent)]" />
              ALG-TWEAKER PRO · Eng. Wael El-Gamal · 01222355769
            </span>
            <span className="mono hidden sm:block">.NET 8 · WPF-UI · Fluent</span>
          </div>
        </main>
      </div>

      <StatusBar />
      <Toasts />
      <AboutModal />

      {explorerRestarting && (
        <div className="fixed inset-0 z-[200] grid place-items-center bg-[#04070b]/85 p-4 backdrop-blur-md animate-fade">
          <div className={cn("panel relative w-full max-w-[340px] overflow-hidden p-6 text-center shadow-2xl")}>
            <div className="shimmer absolute inset-x-0 top-0 h-0.5" />
            <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl border border-[color-mix(in_srgb,var(--accent)_30%,transparent)] bg-[var(--accent-soft)]">
              <span className="animate-spin-slow">
                <BrandMark size={36} />
              </span>
            </div>
            <div className="text-[14px] font-extrabold text-[var(--text)]">{t("hdr.restartExplorer")}</div>
            <div className="mono mt-1 text-[9px] text-[var(--faint)]">explorer.exe · silent restart</div>
            <div className="mt-3">
              <div className="progress">
                <span style={{ width: "100%" }} className="animate-pulse" />
              </div>
            </div>
            <div className="mt-2 text-[9px] text-[var(--muted)]">{t("app.pendingNote")}</div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <AppProvider>
        <Workspace />
      </AppProvider>
    </I18nProvider>
  );
}
