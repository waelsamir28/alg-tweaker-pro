import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  BadgeCheck,
  Boxes,
  CheckCircle2,
  CircleHelp,
  Cpu,
  Globe,
  HardDrive,
  Info,
  Layers,
  Maximize2,
  Menu,
  Minimize2,
  Moon,
  Phone,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
  Sun,
  Workflow,
  X,
  XCircle,
  Activity,
} from "lucide-react";
import { useApp } from "../store";
import { useI18n, type TKey } from "../i18n";
import { NAV_ITEMS, type TabKey } from "../nav";
import { Button, Modal, ProgressBar } from "./ui";
import { THEME_PRESETS } from "../data/config";
import { cn } from "../utils/cn";

export function BrandMark({ size = 36 }: { size?: number }) {
  return (
    <span
      className="relative grid shrink-0 place-items-center overflow-hidden rounded-[11px] border border-[color-mix(in_srgb,var(--accent)_38%,transparent)] shadow-[0_8px_22px_-12px_var(--accent-ring)]"
      style={{
        width: size,
        height: size,
        background: "linear-gradient(140deg, color-mix(in srgb, var(--accent) 30%, #0a1119), #080d13 70%)",
      }}
    >
      <span
        className="absolute inset-0 opacity-70"
        style={{
          background: "radial-gradient(circle at 30% 20%, var(--accent), transparent 62%)",
        }}
      />
      <svg viewBox="0 0 32 32" width={size * 0.62} height={size * 0.62} className="relative">
        <path d="M6 25 16 6l10 19h-5.4l-4.6-9.3L11.4 25Z" fill="url(#algmark)" />
        <defs>
          <linearGradient id="algmark" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--accent)" />
            <stop offset="100%" stopColor="var(--accent-2)" />
          </linearGradient>
        </defs>
      </svg>
    </span>
  );
}

/* ================================================================== */
/* Header                                                              */
/* ================================================================== */
export function Header({
  activeTab,
  onNavigate,
}: {
  activeTab: TabKey;
  onNavigate: (tab: TabKey) => void;
}) {
  const { t, toggleLang, lang } = useI18n();
  const {
    toggleTheme,
    theme,
    toggleFullscreen,
    isFullscreen,
    restartExplorer,
    explorerRestarting,
    setSidebarOpen,
    setAboutOpen,
    pendingCount,
  } = useApp();

  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return NAV_ITEMS;
    return NAV_ITEMS.filter((item) => t(item.labelKey).toLowerCase().includes(q));
  }, [query, t]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="relative z-40 flex h-[62px] shrink-0 items-center gap-2 border-b border-[var(--border)] bg-[color-mix(in_srgb,var(--bg)_78%,transparent)] px-3 backdrop-blur-xl sm:gap-3 sm:px-4">
      <button
        type="button"
        onClick={() => setSidebarOpen(true)}
        className="btn btn-ghost btn-icon lg:hidden"
        aria-label={t("hdr.menu")}
      >
        <Menu className="h-4.5 w-4.5" />
      </button>

      <button
        type="button"
        onClick={() => onNavigate("dashboard")}
        className="group flex items-center gap-2.5 text-start"
        aria-label="ALG-TWEAKER PRO"
      >
        <BrandMark />
        <span className="hidden flex-col leading-none sm:flex">
          <span className="flex items-center gap-1.5">
            <span className="text-[15px] font-black tracking-tight text-[var(--text)]">
              ALG<span className="text-[var(--muted)]">-</span>TWEAKER
            </span>
            <span className="rounded-[5px] bg-[linear-gradient(120deg,var(--accent),var(--accent-2))] px-1.5 py-[3px] text-[8.5px] font-black tracking-wider text-[#04130e]">
              PRO
            </span>
          </span>
          <span className="mt-1 text-[10px] font-semibold text-[var(--muted)]">{t("hdr.tagline")}</span>
        </span>
      </button>

      {/* Search */}
      <div className="relative mx-auto hidden w-full max-w-[300px] md:block">
        <div className="flex h-9 items-center gap-2 rounded-[10px] border border-[var(--border)] bg-[var(--panel-3)]/70 px-2.5 transition-colors focus-within:border-[var(--accent)]">
          <Search className="h-3.5 w-3.5 shrink-0 text-[var(--faint)]" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSearchOpen(true);
            }}
            onFocus={() => setSearchOpen(true)}
            onBlur={() => window.setTimeout(() => setSearchOpen(false), 160)}
            placeholder={t("hdr.search")}
            className="w-full bg-transparent text-[11.5px] font-semibold text-[var(--text)] outline-none placeholder:text-[var(--faint)]"
          />
          <kbd className="mono hidden shrink-0 rounded border border-[var(--border-strong)] bg-[var(--panel)] px-1 py-0.5 text-[9px] text-[var(--faint)] lg:block">
            Ctrl K
          </kbd>
        </div>
        {searchOpen && (
          <div className="panel absolute inset-x-0 top-[calc(100%+6px)] z-50 overflow-hidden p-1.5 shadow-2xl animate-rise">
            <div className="px-2 py-1 text-[9px] font-extrabold tracking-[0.15em] text-[var(--faint)] uppercase">
              {t("hdr.quickNav")}
            </div>
            {results.length === 0 && (
              <div className="px-2 py-3 text-[11px] text-[var(--muted)]">{t("hdr.noResults")}</div>
            )}
            {results.map((item) => (
              <button
                key={item.key}
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  onNavigate(item.key);
                  setSearchOpen(false);
                  setQuery("");
                }}
                className={cn(
                  "flex w-full items-center gap-2.5 rounded-lg px-2 py-2 text-start transition-colors hover:bg-[var(--hover)]",
                  activeTab === item.key && "bg-[var(--accent-soft)]"
                )}
              >
                <item.icon
                  className={cn("h-3.5 w-3.5", activeTab === item.key ? "text-[var(--accent)]" : "text-[var(--muted)]")}
                />
                <span className="flex-1 text-[11.5px] font-bold text-[var(--text)]">{t(item.labelKey)}</span>
                {activeTab === item.key && <span className="dot text-[var(--accent)]" />}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="ms-auto flex items-center gap-1.5">
        <div className="hidden items-center gap-2 rounded-[10px] border border-[var(--border)] bg-[var(--panel-2)]/70 px-2.5 py-1.5 2xl:flex">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-[linear-gradient(135deg,var(--accent),var(--accent-2))] text-[9px] font-black text-[#04130e]">
            WG
          </span>
          <div className="leading-tight">
            <div className="text-[10px] font-extrabold text-[var(--text)]">Eng. Wael El-Gamal</div>
            <a
              href="tel:01222355769"
              className="flex items-center gap-1 text-[9px] font-bold text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
            >
              <Phone className="h-2.5 w-2.5" /> 01222355769
            </a>
          </div>
        </div>

        <span className="mx-0.5 hidden h-6 w-px bg-[var(--border)] xl:block" />

        <button
          type="button"
          onClick={toggleLang}
          className="btn btn-secondary h-9 gap-1.5 !rounded-[10px] !px-2.5 text-[11px]"
          title={t("hdr.lang")}
        >
          <Globe className="h-3.5 w-3.5 text-[var(--accent)]" />
          <span className="font-extrabold">{lang === "en" ? "العربية" : "EN"}</span>
        </button>

        <button
          type="button"
          onClick={toggleTheme}
          className="btn btn-ghost btn-icon"
          title={t("hdr.theme")}
          aria-label={t("hdr.theme")}
        >
          {theme === "midnight" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>

        <button
          type="button"
          onClick={toggleFullscreen}
          className="btn btn-ghost btn-icon hidden sm:inline-flex"
          title={isFullscreen ? t("hdr.exitFullscreen") : t("hdr.fullscreen")}
          aria-label={isFullscreen ? t("hdr.exitFullscreen") : t("hdr.fullscreen")}
        >
          {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
        </button>

        <button
          type="button"
          onClick={() => setAboutOpen(true)}
          className="btn btn-ghost btn-icon"
          title={t("nav.about")}
          aria-label={t("nav.about")}
        >
          <Info className="h-4 w-4" />
        </button>

        <Button
          variant="primary"
          size="sm"
          onClick={restartExplorer}
          loading={explorerRestarting}
          className="relative !h-9 !rounded-[10px]"
          title={t("hdr.restartExplorer")}
        >
          {!explorerRestarting && <RefreshCw className="h-3.5 w-3.5" />}
          <span className="hidden md:inline">{t("hdr.restartExplorer")}</span>
          {pendingCount > 0 && (
            <span className="grid h-4 min-w-4 place-items-center rounded-full bg-[#04130e]/25 px-1 text-[9px] font-black text-[#04130e]">
              {pendingCount}
            </span>
          )}
        </Button>
      </div>
    </header>
  );
}

/* ================================================================== */
/* Sidebar                                                             */
/* ================================================================== */
export function Sidebar({
  activeTab,
  onNavigate,
}: {
  activeTab: TabKey;
  onNavigate: (tab: TabKey) => void;
}) {
  const { t } = useI18n();
  const { stats, pendingCount, setSidebarOpen, sidebarOpen, setAboutOpen, settings, activity } = useApp();
  const activePreset = THEME_PRESETS.find((p) => p.id === settings.themePreset) ?? THEME_PRESETS[0];

  const content = (
    <div className="flex h-full flex-col gap-3 p-3">
      <div className="flex items-center justify-between px-1.5">
        <span className="text-[9.5px] font-extrabold tracking-[0.16em] text-[var(--faint)] uppercase">
          {t("nav.section")}
        </span>
        <span className="chip !px-1.5 !py-0.5 !text-[9px]">6</span>
      </div>

      <nav className="flex flex-col gap-1" aria-label={t("nav.section")}>
        {NAV_ITEMS.map((item, index) => {
          const Icon = item.icon;
          const badge =
            item.key === "performance" && pendingCount > 0
              ? pendingCount
              : item.key === "backup"
                ? activity.length
                : null;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => {
                onNavigate(item.key);
                setSidebarOpen(false);
              }}
              className={cn(
                "group relative flex items-center gap-2.5 overflow-hidden rounded-[11px] border px-2.5 py-2.5 text-start transition-all duration-200",
                activeTab === item.key
                  ? "border-[color-mix(in_srgb,var(--accent)_26%,transparent)] bg-[var(--accent-soft)]"
                  : "border-transparent text-[var(--muted)] hover:border-[var(--border)] hover:bg-[var(--hover)] hover:text-[var(--text)]"
              )}
              style={{ animationDelay: `${index * 25}ms` }}
            >
              <Icon
                className={cn(
                  "h-4 w-4 shrink-0",
                  activeTab === item.key ? "text-[var(--accent)]" : "text-[var(--faint)] group-hover:text-[var(--accent)]"
                )}
              />
              <span className="flex-1 truncate text-[12px] font-bold">{t(item.labelKey)}</span>
              {badge !== null && badge > 0 && (
                <span
                  className={cn(
                    "grid h-[17px] min-w-[17px] place-items-center rounded-full px-1 text-[9px] font-black",
                    item.key === "performance"
                      ? "bg-[var(--warn-soft)] text-[var(--warn)]"
                      : "bg-[var(--panel-3)] text-[var(--faint)]"
                  )}
                >
                  {badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="divider my-1" />

      <div className="panel-flat overflow-hidden">
        <div className="flex items-center justify-between border-b border-[var(--border)] px-2.5 py-2">
          <span className="flex items-center gap-1.5 text-[9px] font-extrabold tracking-[0.13em] text-[var(--faint)] uppercase">
            <Activity className="h-3 w-3 text-[var(--accent)]" />
            {t("dash.monitor")}
          </span>
          <span className="chip chip-accent !px-1.5 !py-0.5 !text-[8.5px]">
            <span className="live-dot !h-1 !w-1" /> LIVE
          </span>
        </div>
        <div className="space-y-2.5 p-2.5">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[10px] font-bold text-[var(--muted)]">
              <ShieldCheck className="h-3 w-3 text-[var(--accent)]" /> {t("st.elevated")}
            </span>
            <span className="mono text-[9px] text-[var(--accent)]">SYSTEM</span>
          </div>
          <MiniMeter icon={<Cpu className="h-3 w-3" />} label={t("dash.cpu")} value={stats.cpu} />
          <MiniMeter icon={<HardDrive className="h-3 w-3" />} label={t("dash.memory")} value={stats.ram} />
          {pendingCount > 0 && (
            <div className="flex items-center gap-1.5 rounded-lg border border-[color-mix(in_srgb,var(--warn)_28%,transparent)] bg-[var(--warn-soft)] px-2 py-1.5">
              <AlertTriangle className="h-3 w-3 shrink-0 text-[var(--warn)]" />
              <span className="text-[9.5px] font-bold text-[var(--warn)]">
                {pendingCount} {t("dash.restartNeeded")}
              </span>
            </div>
          )}
          <div className="flex items-center justify-between text-[9px] text-[var(--faint)]">
            <span>{t("app.themeModes")}</span>
            <span className="font-bold text-[var(--muted)]">{t(activePreset.nameKey)}</span>
          </div>
        </div>
      </div>

      <div className="mt-auto">
        <div className="panel-flat relative overflow-hidden p-3">
          <div
            className="pointer-events-none absolute -top-8 -end-8 h-24 w-24 rounded-full opacity-25 blur-2xl"
            style={{ background: "var(--accent)" }}
          />
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-[color-mix(in_srgb,var(--accent)_28%,transparent)] bg-[linear-gradient(135deg,color-mix(in_srgb,var(--accent)_22%,transparent),transparent)] text-[11px] font-black text-[var(--accent)]">
              WG
            </span>
            <div className="min-w-0 leading-tight">
              <div className="truncate text-[11px] font-extrabold text-[var(--text)]">Eng. Wael El-Gamal</div>
              <a href="tel:01222355769" className="mt-0.5 flex items-center gap-1 text-[9.5px] font-bold text-[var(--muted)] hover:text-[var(--accent)]">
                <Phone className="h-2.5 w-2.5" /> 01222355769
              </a>
            </div>
          </div>
          <div className="mt-2.5 flex items-center gap-1.5">
            <Button size="sm" variant="secondary" className="flex-1 !text-[10px]" onClick={() => setAboutOpen(true)}>
              <Info className="h-3 w-3" /> {t("nav.about")}
            </Button>
            <span className="chip !px-1.5 !py-1 !text-[8.5px]">v2.4.1</span>
          </div>
        </div>
        <div className="mt-2 flex items-center justify-between px-1 text-[8.5px] text-[var(--faint)]">
          <span>{t("nav.footerHint")}</span>
          <span className="mono">.NET 8</span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden w-[248px] shrink-0 border-e border-[var(--border)] bg-[color-mix(in_srgb,var(--bg-soft)_82%,transparent)] lg:block">
        {content}
      </aside>

      {sidebarOpen && (
        <div className="fixed inset-0 z-[90] lg:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade" onClick={() => setSidebarOpen(false)} />
          <div className="absolute inset-y-0 start-0 w-[272px] border-e border-[var(--border)] bg-[var(--bg-soft)] shadow-2xl animate-rise">
            <div className="flex items-center justify-between border-b border-[var(--border)] px-3 py-2">
              <div className="flex items-center gap-2">
                <BrandMark size={28} />
                <span className="text-[12px] font-black">ALG-TWEAKER PRO</span>
              </div>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                className="grid h-8 w-8 place-items-center rounded-lg text-[var(--muted)] hover:bg-[var(--hover)]"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto">{content}</div>
          </div>
        </div>
      )}
    </>
  );
}

function MiniMeter({ icon, label, value }: { icon: React.ReactNode; label: string; value: number }) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-[9px]">
        <span className="flex items-center gap-1 font-bold text-[var(--faint)]">
          {icon} {label}
        </span>
        <span className="mono font-bold text-[var(--muted)]">{value}%</span>
      </div>
      <ProgressBar value={value} height={4} />
    </div>
  );
}

/* ================================================================== */
/* Status bar                                                          */
/* ================================================================== */
export function StatusBar() {
  const { t } = useI18n();
  const { pendingCount, stats } = useApp();
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <footer className="z-30 flex h-[30px] shrink-0 items-center gap-2 overflow-hidden border-t border-[var(--border)] bg-[color-mix(in_srgb,var(--bg-soft)_90%,transparent)] px-3 text-[9.5px] font-semibold text-[var(--faint)] backdrop-blur">
      <span className="flex shrink-0 items-center gap-1.5">
        <span className="live-dot !h-1.5 !w-1.5" />
        <span className="text-[var(--accent)]">{t("st.ready")}</span>
      </span>
      <span className="mx-1 hidden h-3 w-px bg-[var(--border)] sm:block" />
      <span className="hidden items-center gap-1.5 sm:flex">
        <ShieldCheck className="h-2.5 w-2.5 text-[var(--accent)]" />
        {t("st.elevated")} · {t("st.registrySync")}
      </span>
      <span className="hidden items-center gap-1.5 lg:flex">
        <span className="mono">{stats.cpu}% CPU · {stats.ram}% RAM</span>
      </span>
      <div className="ms-auto flex items-center gap-2">
        {pendingCount > 0 && (
          <span className="chip chip-warn !px-1.5 !py-0.5 !text-[8.5px]">
            <RefreshCw className="h-2 w-2" /> {pendingCount} {t("st.pending")}
          </span>
        )}
        <span className="hidden items-center gap-1.5 md:flex">
          <span className="dot text-[var(--accent)]" /> 18 {t("st.applied")}
        </span>
        <span className="mono hidden sm:block">{now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}</span>
        <span className="hidden text-[8.5px] lg:block">{t("st.dev")}</span>
      </div>
    </footer>
  );
}

/* ================================================================== */
/* Toasts                                                              */
/* ================================================================== */
export function Toasts() {
  const { t } = useI18n();
  const { toasts, dismissToast } = useApp();

  return (
    <div className="pointer-events-none fixed inset-x-3 top-[70px] z-[150] flex flex-col items-end gap-2 sm:inset-x-auto sm:end-4 sm:w-[356px]">
      {toasts.map((toast) => {
        const meta =
          toast.tone === "success"
            ? { icon: <CheckCircle2 className="h-4 w-4" />, color: "var(--accent)", bg: "var(--accent-soft)" }
            : toast.tone === "error"
              ? { icon: <XCircle className="h-4 w-4" />, color: "var(--danger)", bg: "var(--danger-soft)" }
              : toast.tone === "warning"
                ? { icon: <AlertTriangle className="h-4 w-4" />, color: "var(--warn)", bg: "var(--warn-soft)" }
                : { icon: <Info className="h-4 w-4" />, color: "var(--info)", bg: "var(--info-soft)" };
        const base = t(toast.key as TKey);
        const params: Record<string, string | number> = { ...(toast.params ?? {}) };
        if (toast.nameKey) params.name = t(toast.nameKey as TKey);
        const text = t(toast.key as TKey, params);
        const showNameLine = Boolean(toast.nameKey) && !base.includes("{name}");
        return (
          <div
            key={toast.id}
            className="panel pointer-events-auto flex w-full items-start gap-2.5 p-3 shadow-2xl animate-toast"
            role="status"
          >
            <span
              className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg border"
              style={{ color: meta.color, background: meta.bg, borderColor: `color-mix(in srgb, ${meta.color} 28%, transparent)` }}
            >
              {meta.icon}
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-[11.5px] leading-snug font-bold text-[var(--text)]">{text}</div>
              {showNameLine && (
                <div className="mt-0.5 text-[9.5px] text-[var(--faint)]">{toast.nameKey ? t(toast.nameKey as TKey) : ""}</div>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="grid h-6 w-6 shrink-0 place-items-center rounded-md text-[var(--faint)] transition-colors hover:bg-[var(--hover)] hover:text-[var(--text)]"
              aria-label={t("common.close")}
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

/* ================================================================== */
/* About modal                                                         */
/* ================================================================== */
export function AboutModal() {
  const { t } = useI18n();
  const { aboutOpen, setAboutOpen } = useApp();

  const rows = [
    {
      icon: <BadgeCheck className="h-3.5 w-3.5" />,
      label: t("about.developer"),
      value: t("about.developerName"),
      sub: t("about.role"),
    },
    {
      icon: <Phone className="h-3.5 w-3.5" />,
      label: t("about.support"),
      value: "01222355769",
      sub: t("about.contact"),
      href: "tel:01222355769",
    },
    {
      icon: <Boxes className="h-3.5 w-3.5" />,
      label: t("about.framework"),
      value: t("about.frameworkValue"),
    },
    {
      icon: <ShieldCheck className="h-3.5 w-3.5" />,
      label: t("about.elevation"),
      value: t("about.elevationValue"),
      mono: true,
    },
    {
      icon: <Workflow className="h-3.5 w-3.5" />,
      label: t("about.workflow"),
      value: t("about.workflowValue"),
    },
    {
      icon: <CircleHelp className="h-3.5 w-3.5" />,
      label: t("about.license"),
      value: t("about.licenseValue"),
    },
  ];

  return (
    <Modal
      open={aboutOpen}
      onClose={() => setAboutOpen(false)}
      title={t("about.title")}
      subtitle={t("about.subtitle")}
      width={560}
      icon={<Sparkles className="h-4.5 w-4.5" />}
      footer={
        <>
          <span className="me-auto text-[9.5px] text-[var(--faint)]">ALG-TWEAKER PRO · {t("about.version")} 2.4.1</span>
          <Button variant="secondary" size="sm" onClick={() => setAboutOpen(false)}>
            {t("about.close")}
          </Button>
          <a href="tel:01222355769">
            <Button variant="primary" size="sm">
              <Phone className="h-3.5 w-3.5" /> 01222355769
            </Button>
          </a>
        </>
      }
    >
      <div className="mb-3 flex items-center gap-3 rounded-xl border border-[color-mix(in_srgb,var(--accent)_22%,var(--border))] bg-[linear-gradient(120deg,var(--accent-soft),transparent_70%)] p-3">
        <BrandMark size={44} />
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[15px] font-black tracking-tight">ALG-TWEAKER PRO</span>
            <span className="chip chip-accent !text-[8.5px]">v2.4.1</span>
          </div>
          <div className="mt-0.5 text-[10.5px] text-[var(--muted)]">{t("about.description")}</div>
        </div>
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        {rows.map((row) => (
          <div
            key={row.label}
            className="rounded-xl border border-[var(--border)] bg-[var(--panel-3)]/60 p-2.5"
          >
            <div className="flex items-center gap-1.5 text-[9px] font-extrabold tracking-wide text-[var(--faint)] uppercase">
              <span className="text-[var(--accent)]">{row.icon}</span>
              {row.label}
            </div>
            {row.href ? (
              <a
                href={row.href}
                className="mt-1 block text-[12.5px] font-extrabold text-[var(--text)] transition-colors hover:text-[var(--accent)]"
              >
                {row.value}
              </a>
            ) : (
              <div className={cn("mt-1 text-[12px] font-bold text-[var(--text)]", row.mono && "mono !text-[11px]")}>
                {row.value}
              </div>
            )}
            {row.sub && <div className="mt-0.5 text-[9.5px] text-[var(--muted)]">{row.sub}</div>}
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-start gap-2 rounded-xl border border-[var(--border)] bg-[var(--panel-3)]/60 p-2.5 text-[10px] leading-relaxed text-[var(--muted)]">
        <Layers className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
        {t("about.webConsoleNote")}
      </div>
    </Modal>
  );
}
