import {
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Eye,
  EyeOff,
  Gauge,
  HardDrive,
  Lock,
  Power,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Timer,
  Trash2,
  Wind,
  Zap,
} from "lucide-react";
import { useApp } from "../store";
import { useI18n } from "../i18n";
import { CLEANER_PATHS, TWEAKS } from "../data/config";
import { Button, InfoNote, Panel, CardHeader, SectionHeading, SettingRow, ProgressBar } from "../components/ui";
import { cn } from "../utils/cn";

const def = (key: string) => TWEAKS.find((t) => t.key === key)!;

export function Performance() {
  const { t, lang } = useI18n();
  const {
    tweaks,
    toggleTweak,
    settings,
    enableUltimatePlan,
    planBusy,
    scanCleaner,
    cleanNow,
    cleaner,
    pendingCount,
  } = useApp();

  const telemetry = def("telemetry");
  const diagnostic = def("diagnostic");
  const webSearch = def("webSearch");
  const showExt = def("showExtensions");
  const showHidden = def("showHidden");
  const ultimate = def("ultimatePlan");

  const scan = settings.cleanerScan;
  const totalJunk = scan ? scan.temp + scan.windowsTemp + scan.prefetch : 0;
  const categories = [
    { key: "temp", label: t("pf.temp"), path: CLEANER_PATHS.temp, value: scan?.temp ?? 0, icon: <HardDrive className="h-3.5 w-3.5" />, color: "var(--accent)" },
    { key: "windowsTemp", label: t("pf.winTemp"), path: CLEANER_PATHS.windowsTemp, value: scan?.windowsTemp ?? 0, icon: <Wind className="h-3.5 w-3.5" />, color: "var(--accent-2)" },
    { key: "prefetch", label: t("pf.prefetch"), path: CLEANER_PATHS.prefetch, value: scan?.prefetch ?? 0, icon: <Cpu className="h-3.5 w-3.5" />, color: "var(--info)" },
  ];
  const maxCat = Math.max(scan?.temp ?? 1, scan?.windowsTemp ?? 1, scan?.prefetch ?? 1);

  return (
    <div className="mx-auto w-full max-w-[1360px] space-y-3.5 p-3 sm:p-4 lg:p-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <SectionHeading eyebrow="MODULE 04" title={t("pf.title")} description={t("pf.subtitle")} />
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="chip chip-accent">
            <ShieldCheck className="h-2.5 w-2.5" /> {t("common.safe")}
          </span>
          <span className="chip">HKLM + HKCU</span>
        </div>
      </div>

      <div className="grid gap-3.5 xl:grid-cols-2">
        {/* -------------------------------------------------- Power plan */}
        <Panel className="overflow-hidden">
          <CardHeader
            icon={<Gauge className="h-4 w-4" />}
            title={t("pf.powerTitle")}
            description={t("pf.powerDesc")}
            action={
              <span className="chip chip-accent !text-[8.5px]">
                <Zap className="h-2.5 w-2.5" /> {settings.powerPlan === "ultimate" ? t("pf.ultimate") : t("pf.balanced")}
              </span>
            }
          />
          <div className="p-3.5">
            <div className="relative overflow-hidden rounded-xl border border-[color-mix(in_srgb,var(--accent)_22%,var(--border))] bg-[linear-gradient(120deg,var(--accent-soft),transparent_65%)] p-3">
              <div className="pointer-events-none absolute -end-6 -top-8 h-24 w-24 rounded-full bg-[var(--accent-soft)] blur-2xl" />
              <div className="relative flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-[color-mix(in_srgb,var(--accent)_28%,transparent)] bg-[var(--panel)] text-[var(--accent)]">
                  <Power className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-[9px] font-extrabold tracking-[0.14em] text-[var(--faint)] uppercase">
                    {t("pf.currentPlan")}
                  </div>
                  <div className="mt-0.5 text-[15px] font-black text-[var(--text)]">
                    {settings.powerPlan === "ultimate" ? t("pf.ultimate") : t("pf.balanced")}
                  </div>
                  <div className="mono mt-0.5 truncate text-[8.5px] text-[var(--faint)]">
                    {settings.powerPlan === "ultimate" ? ultimate.onValue : ultimate.offValue}
                  </div>
                </div>
                <span className={cn("chip !text-[8.5px]", settings.powerPlan === "ultimate" ? "chip-accent" : "")}>
                  {settings.powerPlan === "ultimate" ? t("pf.planActive") : t("common.active")}
                </span>
              </div>
              <div className="relative mt-3 flex items-center gap-2">
                <Button
                  size="sm"
                  variant="primary"
                  onClick={enableUltimatePlan}
                  loading={planBusy}
                  disabled={settings.powerPlan === "ultimate"}
                >
                  <Zap className="h-3 w-3" />
                  {planBusy ? t("common.processing") : settings.powerPlan === "ultimate" ? t("pf.planActive") : t("pf.enablePlan")}
                </Button>
                {settings.powerPlan === "ultimate" && (
                  <span className="flex items-center gap-1 text-[9.5px] font-bold text-[var(--accent)]">
                    <CheckCircle2 className="h-3 w-3" /> {t("toast.planEnabled")}
                  </span>
                )}
              </div>
            </div>

            <div className="mt-2.5 space-y-1.5">
              {[
                { id: "balanced", name: t("pf.balanced"), desc: "Recommended for most PCs", active: settings.powerPlan === "balanced" },
                { id: "ultimate", name: t("pf.ultimate"), desc: "Maximum performance · hidden scheme", active: settings.powerPlan === "ultimate" },
              ].map((plan) => (
                <div
                  key={plan.id}
                  className={cn(
                    "flex items-center gap-2 rounded-lg border px-2.5 py-2 transition-colors",
                    plan.active
                      ? "border-[color-mix(in_srgb,var(--accent)_28%,var(--border))] bg-[var(--accent-soft)]"
                      : "border-[var(--border)] bg-[var(--panel-3)]/50"
                  )}
                >
                  <span className={cn("h-2 w-2 rounded-full", plan.active ? "bg-[var(--accent)]" : "bg-[var(--border-strong)]")} />
                  <div className="min-w-0 flex-1">
                    <div className="text-[10.5px] font-bold text-[var(--text)]">{plan.name}</div>
                    <div className="truncate text-[9px] text-[var(--faint)]">{plan.desc}</div>
                  </div>
                  {plan.active && <span className="chip chip-accent !px-1.5 !py-0.5 !text-[8px]">{t("common.active")}</span>}
                </div>
              ))}
            </div>

            <div className="mono mt-2.5 overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--panel-3)]/60 px-2 py-1.5 text-[8.5px] text-[var(--faint)]" dir="ltr">
              {t("pf.planNote")}
            </div>
            <div className="mt-2 flex items-start gap-1.5 text-[9px] leading-relaxed text-[var(--faint)]">
              <AlertTriangle className="mt-0.5 h-2.5 w-2.5 shrink-0 text-[var(--warn)]" /> {t("pf.powerNote")}
            </div>
          </div>
        </Panel>

        {/* ---------------------------------------------------- Privacy */}
        <Panel className="overflow-hidden">
          <CardHeader
            icon={<Lock className="h-4 w-4" />}
            title={t("pf.privacyTitle")}
            description={t("pf.privacyDesc")}
            action={<span className="chip !text-[8.5px]">3 policies</span>}
          />
          <div className="divide-y divide-[var(--border)]">
            <SettingRow
              title={t(telemetry.labelKey)}
              description={t(telemetry.descKey)}
              path={telemetry.path}
              value={telemetry.valueName}
              checked={tweaks.telemetry}
              onChange={() => toggleTweak("telemetry")}
              icon={<ShieldCheck className="h-3.5 w-3.5" />}
            />
            <div className="border-t border-[var(--border)]">
              <SettingRow
                title={t(diagnostic.labelKey)}
                description={t(diagnostic.descKey)}
                path={diagnostic.path}
                value={diagnostic.valueName}
                checked={tweaks.diagnostic}
                onChange={() => toggleTweak("diagnostic")}
                icon={<Lock className="h-3.5 w-3.5" />}
              />
            </div>
            <div className="border-t border-[var(--border)]">
              <SettingRow
                title={t(webSearch.labelKey)}
                description={t(webSearch.descKey)}
                path={webSearch.path}
                value={webSearch.valueName}
                checked={tweaks.webSearch}
                onChange={() => toggleTweak("webSearch")}
                icon={<Sparkles className="h-3.5 w-3.5" />}
              />
            </div>
          </div>
          <div className="border-t border-[var(--border)] bg-[var(--panel-2)] px-4 py-2.5 text-[9px] text-[var(--faint)] sm:px-5">
            {t("pf.startAdsDesc")} · AllowTelemetry = 0
          </div>
        </Panel>
      </div>

      <div className="grid gap-3.5 xl:grid-cols-[0.85fr_1.4fr]">
        {/* ----------------------------------------------- Explorer */}
        <Panel className="overflow-hidden">
          <CardHeader
            icon={<Eye className="h-4 w-4" />}
            title={t("pf.explorerTitle")}
            description={t("pf.explorerDesc")}
            action={<span className="chip !text-[8.5px]">Advanced</span>}
          />
          <div className="divide-y divide-[var(--border)]">
            <SettingRow
              title={t(showExt.labelKey)}
              description={t(showExt.descKey)}
              path={showExt.path}
              value={showExt.valueName}
              checked={tweaks.showExtensions}
              onChange={() => toggleTweak("showExtensions")}
              icon={<Eye className="h-3.5 w-3.5" />}
              restart
            />
            <div className="border-t border-[var(--border)]">
              <SettingRow
                title={t(showHidden.labelKey)}
                description={t(showHidden.descKey)}
                path={showHidden.path}
                value={showHidden.valueName}
                checked={tweaks.showHidden}
                onChange={() => toggleTweak("showHidden")}
                icon={<EyeOff className="h-3.5 w-3.5" />}
                restart
              />
            </div>
          </div>
          <div className="border-t border-[var(--border)] p-3">
            <InfoNote icon={<Timer className="h-3.5 w-3.5" />} tone="info">
              {t("pf.restartNote")}
            </InfoNote>
            {pendingCount > 0 && (
              <div className="mt-2 flex items-center gap-1.5 text-[9.5px] font-bold text-[var(--warn)]">
                <AlertTriangle className="h-3 w-3" /> {pendingCount} {t("common.restartRequired")}
              </div>
            )}
          </div>
        </Panel>

        {/* ------------------------------------------------- Cleaner */}
        <Panel className="overflow-hidden">
          <CardHeader
            icon={<Trash2 className="h-4 w-4" />}
            title={t("pf.cleanerTitle")}
            description={t("pf.cleanerDesc")}
            action={
              <span className={cn("chip !text-[8.5px]", scan ? "chip-accent" : "")}>
                {scan ? `${totalJunk} MB` : t("common.ready")}
              </span>
            }
          />
          <div className="p-3.5">
            <div className="grid gap-2.5 sm:grid-cols-3">
              {categories.map((cat) => (
                <div key={cat.key} className="rounded-xl border border-[var(--border)] bg-[var(--panel-3)]/50 p-2.5">
                  <div className="flex items-center justify-between">
                    <span className="grid h-7 w-7 place-items-center rounded-md border border-[var(--border)] bg-[var(--panel)]" style={{ color: cat.color }}>
                      {cat.icon}
                    </span>
                    <span className="mono text-[13px] font-black text-[var(--text)]">
                      {cleaner.busy === "scanning" ? "—" : scan ? cat.value : 0}
                      <span className="ms-0.5 text-[8px] font-bold text-[var(--faint)]">MB</span>
                    </span>
                  </div>
                  <div className="mt-1.5 truncate text-[10px] font-bold text-[var(--text)]">{cat.label}</div>
                  <div className="mono mt-0.5 truncate text-[8px] text-[var(--faint)]" dir="ltr">{cat.path}</div>
                  <div className="mt-1.5">
                    <ProgressBar value={scan ? (cat.value / maxCat) * 100 : 0} height={4} />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--panel-3)]/50 p-2.5">
              <div className="flex min-w-0 flex-1 items-center gap-2">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-[color-mix(in_srgb,var(--accent)_24%,var(--border))] bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Trash2 className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <div className="text-[10px] font-extrabold text-[var(--text)]">{t("pf.breakdown")}</div>
                  <div className="text-[9px] text-[var(--muted)]">
                    {scan ? `${t("pf.foundJunk")}: ${totalJunk} MB` : t("pf.scanFirst")}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <Button size="sm" variant="secondary" onClick={scanCleaner} loading={cleaner.busy === "scanning"}>
                  <ScanLine className="h-3 w-3" /> {cleaner.busy === "scanning" ? t("pf.scanning") : t("pf.scanNow")}
                </Button>
                <Button size="sm" variant="primary" onClick={cleanNow} loading={cleaner.busy === "cleaning"} disabled={!scan}>
                  <Trash2 className="h-3 w-3" /> {cleaner.busy === "cleaning" ? t("pf.cleaning") : t("pf.cleanNow")}
                </Button>
              </div>
            </div>

            {cleaner.busy !== "idle" && (
              <div className="mt-2.5">
                <div className="mb-1 flex justify-between text-[9.5px] font-bold text-[var(--muted)]">
                  <span>{cleaner.busy === "scanning" ? t("pf.scanProgress") : t("pf.cleaningProgress")}</span>
                  <span className="mono text-[var(--accent)]">{cleaner.progress}%</span>
                </div>
                <ProgressBar value={cleaner.progress} tone={cleaner.busy === "cleaning" ? "danger" : "accent"} />
              </div>
            )}

            <div className="mt-3 grid grid-cols-3 gap-1.5">
              {[
                { label: t("pf.lastClean"), value: settings.lastClean ? new Date(settings.lastClean).toLocaleTimeString(lang === "ar" ? "ar-EG" : "en-GB", { hour: "2-digit", minute: "2-digit" }) : t("common.never") },
                { label: t("pf.foundJunk"), value: scan ? `${totalJunk} MB` : "0 MB" },
                { label: t("pf.readyToClean"), value: scan ? t("common.yes") : t("common.no") },
              ].map((s) => (
                <div key={s.label} className="rounded-lg border border-[var(--border)] bg-[var(--panel-3)]/40 px-2 py-1.5 text-center">
                  <div className="text-[10.5px] font-extrabold text-[var(--text)]">{s.value}</div>
                  <div className="truncate text-[8px] text-[var(--faint)]">{s.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-2.5 flex items-start gap-1.5 text-[9px] leading-relaxed text-[var(--faint)]">
              <ShieldCheck className="mt-0.5 h-2.5 w-2.5 shrink-0 text-[var(--accent)]" /> {t("pf.cleanerNote")}
            </div>
          </div>
        </Panel>
      </div>

      <InfoNote icon={<Sparkles className="h-3.5 w-3.5" />} tone="success">
        {t("th.policyNote")} · ie4uinit.exe -show · powercfg · reg add
      </InfoNote>
    </div>
  );
}
