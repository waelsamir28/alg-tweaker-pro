import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Cpu,
  DatabaseBackup,
  Gauge,
  HardDrive,
  Image as ImageIcon,
  MemoryStick,
  Plus,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Trash2,
  Zap,
} from "lucide-react";
import { useApp } from "../store";
import { useI18n } from "../i18n";
import { TWEAKS } from "../data/config";
import type { TabKey } from "../nav";
import { Button, Panel, ProgressBar, Ring, SectionHeading, Sparkline, Toggle } from "../components/ui";
import { cn } from "../utils/cn";

export function Dashboard({ onNavigate }: { onNavigate: (tab: TabKey) => void }) {
  const { t, lang } = useI18n();
  const {
    stats,
    tweaks,
    settings,
    activity,
    createRestorePoint,
    restoreProgress,
    restartExplorer,
    explorerRestarting,
    scanCleaner,
    exportProfile,
    rebuildIcons,
    iconsBusy,
    pendingCount,
    toggleTweak,
  } = useApp();

  const enabledCount = Object.values(tweaks).filter(Boolean).length;
  const activeTweaks = TWEAKS.filter((tw) => tweaks[tw.key]).slice(0, 4);
  const ramUsed = Math.round((stats.ram / 100) * 32 * 10) / 10;
  const diskUsedPct = Math.round(((stats.diskTotal - stats.diskFree) / stats.diskTotal) * 100);
  const integrity = Math.max(84, 100 - pendingCount * 3 - (settings.customThemeFile ? 0 : 2));

  const quickActions = [
    {
      id: "restore",
      icon: <Plus className="h-4 w-4" />,
      title: t("dash.createRestore"),
      desc: t("dash.createRestoreDesc"),
      onClick: createRestorePoint,
      busy: restoreProgress !== null,
      progress: restoreProgress,
    },
    {
      id: "explorer",
      icon: <RefreshCw className="h-4 w-4" />,
      title: t("dash.restartExplorer"),
      desc: t("dash.restartExplorerDesc"),
      onClick: restartExplorer,
      busy: explorerRestarting,
    },
    {
      id: "clean",
      icon: <Trash2 className="h-4 w-4" />,
      title: t("dash.deepClean"),
      desc: t("dash.deepCleanDesc"),
      onClick: () => {
        scanCleaner();
        onNavigate("performance");
      },
    },
    {
      id: "backup",
      icon: <DatabaseBackup className="h-4 w-4" />,
      title: t("dash.backupProfile"),
      desc: t("dash.backupProfileDesc"),
      onClick: exportProfile,
    },
    {
      id: "icons",
      icon: <ImageIcon className="h-4 w-4" />,
      title: t("dash.rebuildIcons"),
      desc: t("dash.rebuildIconsDesc"),
      onClick: rebuildIcons,
      busy: iconsBusy,
    },
    {
      id: "perf",
      icon: <Gauge className="h-4 w-4" />,
      title: t("dash.cleaner"),
      desc: t("pf.cleanerDesc"),
      onClick: () => onNavigate("performance"),
    },
  ];

  return (
    <div className="mx-auto w-full max-w-[1360px] space-y-3.5 p-3 sm:p-4 lg:p-5">
      {/* ---------------------------------------------------------- Hero */}
      <section className="hero panel animate-rise">
        <img
          src="/images/lock-bloom.jpg"
          alt=""
          className="pointer-events-none absolute inset-y-0 end-0 h-full w-[72%] object-cover opacity-55"
        />
        <div className="relative z-10 flex flex-col gap-5 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between lg:p-7">
          <div className="max-w-xl">
            <div className="mb-3 flex flex-wrap items-center gap-1.5">
              <span className="chip chip-accent">
                <span className="live-dot !h-1.5 !w-1.5" /> {t("dash.heroBadge")}
              </span>
              <span className="chip">
                <ShieldCheck className="h-2.5 w-2.5 text-[var(--accent)]" /> {t("common.elevated")}
              </span>
              <span className="chip !text-[var(--faint)]">{t("hdr.version")}</span>
            </div>
            <h1 className="text-[26px] leading-[1.15] font-black tracking-tight text-[var(--text)] sm:text-[32px]">
              {t("dash.title").split(",")[0]},
              <span className="text-gradient"> {t("dash.title").split(",")[1] ?? ""}</span>
            </h1>
            <p className="mt-2 max-w-lg text-[12.5px] leading-relaxed text-[var(--muted)]">{t("dash.subtitle")}</p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <Button variant="primary" onClick={createRestorePoint} loading={restoreProgress !== null}>
                <Plus className="h-3.5 w-3.5" />
                {t("dash.createRestore")}
              </Button>
              <Button variant="secondary" onClick={restartExplorer} loading={explorerRestarting}>
                <RefreshCw className="h-3.5 w-3.5" />
                {t("dash.restartExplorer")}
              </Button>
              <Button variant="ghost" onClick={() => onNavigate("appearance")}>
                {t("dash.openModule")}
                <ArrowLeft className="h-3.5 w-3.5 rotate-180 rtl:rotate-0" />
              </Button>
            </div>
            {restoreProgress !== null && (
              <div className="mt-3 max-w-sm">
                <div className="mb-1 flex justify-between text-[10px] font-bold text-[var(--muted)]">
                  <span>{t("dash.restorePoint")}…</span>
                  <span className="mono text-[var(--accent)]">{restoreProgress}%</span>
                </div>
                <ProgressBar value={restoreProgress} />
              </div>
            )}
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[10px] font-semibold text-[var(--muted)]">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-3 w-3 text-[var(--accent)]" /> {t("dash.heroNote")}
              </span>
            </div>
          </div>

          <div className="panel-glass hidden shrink-0 rounded-2xl p-4 lg:block">
            <div className="flex items-center gap-4">
              <Ring value={integrity} label={`${integrity}%`} sublabel={t("dash.integrity")} size={94} />
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-[var(--text)]">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[var(--accent)]" /> {t("dash.protected")}
                </div>
                <div className="text-[10px] text-[var(--muted)]">
                  {enabledCount} {t("dash.tweaksOn")}
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-[var(--muted)]">
                  <Clock className="h-3 w-3 text-[var(--accent)]" />
                  {t("dash.lastScan")}: {new Date().toLocaleTimeString(lang === "ar" ? "ar-EG" : "en-GB", { hour: "2-digit", minute: "2-digit" })}
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-[var(--muted)]">
                  <Sparkles className="h-3 w-3 text-[var(--accent-2)]" />
                  {pendingCount} {t("dash.restartNeeded")}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------ Health cards */}
      <section className="grid grid-cols-2 gap-2.5 xl:grid-cols-4">
        <HealthCard
          icon={<ShieldCheck className="h-3.5 w-3.5" />}
          label={t("dash.windows")}
          value="11 Pro"
          sub={t("dash.build")}
          accent="var(--info)"
          badge="23H2"
        />
        <HealthCard
          icon={<Cpu className="h-3.5 w-3.5" />}
          label={t("dash.cpu")}
          value={`${stats.cpu}%`}
          sub="AMD Ryzen 7 7800X3D"
          accent="var(--accent)"
          badge={t("common.live")}
          live
          footer={<Sparkline data={stats.cpuHistory} height={30} color="var(--accent)" />}
        />
        <HealthCard
          icon={<MemoryStick className="h-3.5 w-3.5" />}
          label={t("dash.memory")}
          value={`${stats.ram}%`}
          sub={`${ramUsed} / 32 GB`}
          accent="var(--accent-2)"
          footer={<ProgressBar value={stats.ram} height={5} tone="info" />}
        />
        <HealthCard
          icon={<HardDrive className="h-3.5 w-3.5" />}
          label={t("dash.disk")}
          value={`${stats.diskFree} GB`}
          sub={`${t("common.free")} ${t("common.of")} ${stats.diskTotal} GB`}
          accent="var(--warn)"
          footer={<ProgressBar value={diskUsedPct} height={5} />}
        />
      </section>

      <div className="grid gap-3.5 xl:grid-cols-[1.55fr_1fr]">
        {/* --------------------------------------------------- Left column */}
        <div className="space-y-3.5">
          <Panel className="overflow-hidden">
            <div className="flex items-center justify-between gap-3 px-4 pt-4 sm:px-5">
              <SectionHeading title={t("dash.quickTitle")} description={t("dash.quickSub")} />
              <span className="chip chip-accent hidden sm:inline-flex">
                <Zap className="h-2.5 w-2.5" /> {t("dash.ready")}
              </span>
            </div>
            <div className="grid gap-2 p-3 sm:grid-cols-2 sm:p-4 xl:grid-cols-3">
              {quickActions.map((action) => (
                <button
                  key={action.id}
                  type="button"
                  onClick={action.onClick}
                  disabled={action.busy}
                  className="group relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--panel-3)]/55 p-3 text-start transition-all hover:-translate-y-0.5 hover:border-[color-mix(in_srgb,var(--accent)_35%,var(--border))] hover:bg-[var(--panel-3)] disabled:opacity-60"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className="grid h-8 w-8 place-items-center rounded-[9px] border border-[color-mix(in_srgb,var(--accent)_22%,var(--border))] bg-[var(--accent-soft)] text-[var(--accent)]">
                      {action.icon}
                    </span>
                    <ArrowLeft className="h-3.5 w-3.5 rotate-180 text-[var(--faint)] transition-transform group-hover:-translate-x-0.5 group-hover:text-[var(--accent)] rtl:rotate-0" />
                  </div>
                  <div className="text-[12px] font-extrabold text-[var(--text)]">{action.title}</div>
                  <div className="mt-0.5 line-clamp-2 text-[10px] leading-relaxed text-[var(--muted)]">{action.desc}</div>
                  {typeof action.progress === "number" && (
                    <div className="mt-2">
                      <ProgressBar value={action.progress} height={4} />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </Panel>

          <Panel className="overflow-hidden">
            <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] px-4 py-3.5 sm:px-5">
              <SectionHeading title={t("dash.activeTitle")} description={t("dash.activeSub")} />
              <Button size="sm" variant="ghost" onClick={() => onNavigate("appearance")}>
                {t("common.viewAll")} <ArrowLeft className="h-3 w-3 rotate-180 rtl:rotate-0" />
              </Button>
            </div>
            <div className="divide-y divide-[var(--border)]">
              {activeTweaks.map((tw) => (
                <div key={tw.key} className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-[var(--hover)] sm:px-5">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Activity className="h-3.5 w-3.5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[12px] font-bold text-[var(--text)]">{t(tw.labelKey)}</div>
                    <div className="mono mt-0.5 truncate text-[9.5px] text-[var(--faint)]">
                      {tw.valueName} = {tw.onValue}
                    </div>
                  </div>
                  {tw.restart && <span className="chip chip-warn hidden sm:inline-flex !px-1.5 !py-0.5 !text-[8.5px]">{t("common.restartRequired")}</span>}
                  <Toggle checked={tweaks[tw.key]} onChange={() => toggleTweak(tw.key)} label={t(tw.labelKey)} />
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between gap-2 border-t border-[var(--border)] bg-[var(--panel-2)] px-4 py-2.5 text-[10px] sm:px-5">
              <span className="font-bold text-[var(--muted)]">
                {enabledCount} {t("dash.tweaksOn")}
              </span>
              <span className="flex items-center gap-1 text-[var(--faint)]">
                <span className="dot text-[var(--accent)]" /> {t("st.registrySync")}
              </span>
            </div>
          </Panel>
        </div>

        {/* -------------------------------------------------- Right column */}
        <div className="space-y-3.5">
          <Panel className="overflow-hidden">
            <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3">
              <SectionHeading title={t("dash.recentTitle")} description={t("dash.recentSub")} />
              <Clock className="h-3.5 w-3.5 text-[var(--faint)]" />
            </div>
            <div className="p-3">
              {activity.slice(0, 5).map((item, index) => (
                <div key={item.id} className="relative flex gap-2.5 pb-3 last:pb-0">
                  {index !== Math.min(activity.length, 5) - 1 && (
                    <span className="absolute start-[11px] top-6 h-full w-px bg-[var(--border)]" />
                  )}
                  <span
                    className={cn(
                      "relative z-10 mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border",
                      item.tone === "success"
                        ? "border-[color-mix(in_srgb,var(--accent)_26%,transparent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                        : item.tone === "warning"
                          ? "border-[color-mix(in_srgb,var(--warn)_26%,transparent)] bg-[var(--warn-soft)] text-[var(--warn)]"
                          : "border-[var(--border)] bg-[var(--panel-3)] text-[var(--muted)]"
                    )}
                  >
                    {item.action === "created" ? (
                      <Plus className="h-3 w-3" />
                    ) : item.action === "cleaned" ? (
                      <Trash2 className="h-3 w-3" />
                    ) : item.action === "exported" ? (
                      <DatabaseBackup className="h-3 w-3" />
                    ) : item.action === "restarted" ? (
                      <RefreshCw className="h-3 w-3" />
                    ) : item.action === "rebuilt" ? (
                      <ImageIcon className="h-3 w-3" />
                    ) : item.action === "plan" ? (
                      <Gauge className="h-3 w-3" />
                    ) : (
                      <CheckCircle2 className="h-3 w-3" />
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-[10.5px] leading-snug font-bold text-[var(--text)]">
                      {t(`act.${item.action}` as never)}
                      {item.nameKey ? <span className="text-[var(--muted)]"> · {t(item.nameKey as never)}</span> : null}
                    </div>
                    <div className="mt-0.5 flex items-center gap-1.5 text-[9px] text-[var(--faint)]">
                      <span className="mono">
                        {new Date(item.at).toLocaleTimeString(lang === "ar" ? "ar-EG" : "en-GB", { hour: "2-digit", minute: "2-digit" })}
                      </span>
                      {item.meta && <span className="truncate">· {item.meta}</span>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => onNavigate("backup")}
              className="flex w-full items-center justify-between border-t border-[var(--border)] bg-[var(--panel-2)] px-4 py-2.5 text-[10px] font-bold text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
            >
              {t("bk.activityTitle")}
              <ArrowLeft className="h-3 w-3 rotate-180 rtl:rotate-0" />
            </button>
          </Panel>

          <Panel className="p-3.5">
            <div className="flex items-start gap-2.5">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-[color-mix(in_srgb,var(--warn)_28%,transparent)] bg-[var(--warn-soft)] text-[var(--warn)]">
                <AlertTriangle className="h-4 w-4" />
              </span>
              <div>
                <div className="text-[11.5px] font-extrabold text-[var(--text)]">{t("dash.safetyTitle")}</div>
                <p className="mt-1 text-[10.5px] leading-relaxed text-[var(--muted)]">{t("dash.safetyBody")}</p>
                <button
                  type="button"
                  onClick={() => onNavigate("backup")}
                  className="mt-2 inline-flex items-center gap-1 text-[10px] font-extrabold text-[var(--accent)]"
                >
                  {t("dash.backupProfile")} <ArrowLeft className="h-3 w-3 rotate-180 rtl:rotate-0" />
                </button>
              </div>
            </div>
          </Panel>

          <Panel className="relative overflow-hidden p-3.5">
            <div className="pointer-events-none absolute -end-6 -top-8 h-24 w-24 rounded-full bg-[var(--accent-soft)] blur-2xl" />
            <div className="relative flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-xl border border-[color-mix(in_srgb,var(--accent)_26%,transparent)] bg-[var(--accent-soft)] text-[var(--accent)]">
                  <ShieldCheck className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-[11px] font-extrabold text-[var(--text)]">{t("dash.adminTitle")}</div>
                  <div className="mt-0.5 max-w-[220px] text-[9.5px] leading-relaxed text-[var(--muted)]">{t("dash.adminBody")}</div>
                </div>
              </div>
              <Ring value={100} size={46} stroke={5} label="✓" />
            </div>
            <div className="mt-3 grid grid-cols-3 gap-1.5">
              {[
                { label: t("st.applied"), value: enabledCount },
                { label: t("st.pending"), value: pendingCount },
                { label: t("common.registry"), value: TWEAKS.length },
              ].map((s) => (
                <div key={s.label} className="rounded-lg border border-[var(--border)] bg-[var(--panel-3)]/60 px-2 py-1.5 text-center">
                  <div className="mono text-[13px] font-black text-[var(--text)]">{s.value}</div>
                  <div className="truncate text-[8.5px] font-bold text-[var(--faint)]">{s.label}</div>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}

function HealthCard({
  icon,
  label,
  value,
  sub,
  accent,
  badge,
  live,
  footer,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub: string;
  accent: string;
  badge?: string;
  live?: boolean;
  footer?: React.ReactNode;
}) {
  return (
    <Panel hover className="relative overflow-hidden p-3">
      <div className="pointer-events-none absolute -end-5 -top-6 h-16 w-16 rounded-full opacity-[0.13] blur-2xl" style={{ background: accent }} />
      <div className="flex items-center justify-between gap-1">
        <span className="flex items-center gap-1.5 text-[9.5px] font-extrabold tracking-wide text-[var(--muted)] uppercase">
          <span style={{ color: accent }}>{icon}</span>
          <span className="truncate">{label}</span>
        </span>
        {badge && (
          <span className={cn("chip !px-1.5 !py-0.5 !text-[8px]", live && "chip-accent")}>
            {live && <span className="live-dot !h-1 !w-1" />}
            {badge}
          </span>
        )}
      </div>
      <div className="mt-1.5 text-[19px] leading-none font-black tracking-tight text-[var(--text)]">{value}</div>
      <div className="mt-1 truncate text-[9.5px] font-semibold text-[var(--faint)]">{sub}</div>
      {footer && <div className="mt-2">{footer}</div>}
    </Panel>
  );
}
