import { useMemo, useState } from "react";
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Clock,
  DatabaseBackup,
  Download,
  Eraser,
  FileJson,
  HardDriveDownload,
  KeyRound,
  Lock,
  RotateCcw,
  ShieldCheck,
  Trash2,
  Upload,
} from "lucide-react";
import { useApp } from "../store";
import { useI18n } from "../i18n";
import { THEME_PRESETS, TWEAKS } from "../data/config";
import { Button, FileDrop, InfoNote, Modal, Panel, CardHeader, SectionHeading, ProgressBar } from "../components/ui";
import { cn } from "../utils/cn";

export function Backup() {
  const { t, lang } = useI18n();
  const {
    tweaks,
    settings,
    activity,
    exportProfile,
    importProfile,
    resetAll,
    resetProgress,
    clearActivity,
  } = useApp();
  const [importing, setImporting] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);
  const [resetText, setResetText] = useState("");

  const enabledCount = Object.values(tweaks).filter(Boolean).length;
  const customIcons = Object.values(settings.icons).filter(Boolean).length;
  const activePreset = THEME_PRESETS.find((p) => p.id === settings.themePreset) ?? THEME_PRESETS[0];
  const modifiedCount = useMemo(
    () => TWEAKS.filter((tw) => tweaks[tw.key] !== tw.defaultValue).length,
    [tweaks]
  );

  const dateLocale = lang === "ar" ? "ar-EG" : "en-GB";

  return (
    <div className="mx-auto w-full max-w-[1360px] space-y-3.5 p-3 sm:p-4 lg:p-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <SectionHeading eyebrow="MODULE 06" title={t("bk.title")} description={t("bk.subtitle")} />
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="chip chip-accent">
            <ShieldCheck className="h-2.5 w-2.5" /> {t("bk.portable")}
          </span>
          <span className="chip">
            <FileJson className="h-2.5 w-2.5" /> JSON · v2
          </span>
        </div>
      </div>

      <div className="grid gap-3.5 xl:grid-cols-2">
        {/* ------------------------------------------------------ Export */}
        <Panel className="overflow-hidden">
          <CardHeader
            icon={<HardDriveDownload className="h-4 w-4" />}
            title={t("bk.exportTitle")}
            description={t("bk.exportDesc")}
            action={<span className="chip chip-accent !text-[8.5px]"><CheckCircle2 className="h-2.5 w-2.5" /> {t("bk.exportReady")}</span>}
          />
          <div className="p-3.5">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--panel-3)]/50 p-3">
              <div className="mb-2 flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[10px] font-extrabold tracking-wide text-[var(--muted)] uppercase">
                  <DatabaseBackup className="h-3 w-3 text-[var(--accent)]" /> {t("bk.profileMeta")}
                </span>
                <span className="mono text-[8.5px] text-[var(--faint)]">ALG-Tweaker-Pro.json</span>
              </div>
              <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                {[
                  { label: t("bk.includedTweaks"), value: enabledCount },
                  { label: t("bk.includedIcons"), value: customIcons },
                  { label: t("common.registry"), value: TWEAKS.length },
                  { label: t("bk.modified"), value: modifiedCount },
                ].map((s) => (
                  <div key={s.label} className="rounded-lg border border-[var(--border)] bg-[var(--panel)]/60 px-2 py-1.5">
                    <div className="mono text-[14px] leading-none font-black text-[var(--text)]">{s.value}</div>
                    <div className="mt-0.5 truncate text-[8px] text-[var(--faint)]">{s.label}</div>
                  </div>
                ))}
              </div>
              <div className="mt-2 space-y-1">
                <Row label={t("bk.includedTheme")} value={t(activePreset.nameKey)} />
                <Row label={t("bk.version")} value="JSON · schema v2" />
                <Row
                  label={t("bk.lastExport")}
                  value={settings.lastExport ? new Date(settings.lastExport).toLocaleString(dateLocale, { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }) : t("bk.noExport")}
                />
              </div>
            </div>
            <Button variant="primary" block className="mt-2.5" onClick={exportProfile}>
              <Download className="h-3.5 w-3.5" /> {t("bk.exportBtn")}
            </Button>
            <div className="mt-2 flex items-center gap-1.5 text-[9px] text-[var(--faint)]">
              <Lock className="h-2.5 w-2.5" /> {t("bk.portable")} · {t("about.licenseValue")}
            </div>
          </div>
        </Panel>

        {/* ------------------------------------------------------ Import */}
        <Panel className="overflow-hidden">
          <CardHeader
            icon={<Upload className="h-4 w-4" />}
            title={t("bk.importTitle")}
            description={t("bk.importDesc")}
            action={<span className="chip !text-[8.5px]">.json</span>}
          />
          <div className="p-3.5">
            <FileDrop
              accept=".json,application/json"
              onFile={async (file) => {
                setImporting(true);
                try {
                  await importProfile(file);
                } catch {
                  /* store already notified */
                } finally {
                  setImporting(false);
                }
              }}
              title={t("bk.dropImport")}
              hint="ALG-TWEAKER-PRO · JSON"
              buttonLabel={importing ? t("bk.importing") : t("bk.chooseFile")}
            />
            <div className="mt-2.5 grid grid-cols-2 gap-1.5">
              <div className="rounded-lg border border-[var(--border)] bg-[var(--panel-3)]/50 p-2">
                <div className="text-[8.5px] font-bold text-[var(--faint)] uppercase">{t("bk.includedTweaks")}</div>
                <div className="mono mt-0.5 text-[13px] font-black text-[var(--text)]">{TWEAKS.length}</div>
              </div>
              <div className="rounded-lg border border-[var(--border)] bg-[var(--panel-3)]/50 p-2">
                <div className="text-[8.5px] font-bold text-[var(--faint)] uppercase">{t("bk.includedIcons")}</div>
                <div className="mono mt-0.5 text-[13px] font-black text-[var(--text)]">6</div>
              </div>
            </div>
            <InfoNote icon={<KeyRound className="h-3.5 w-3.5" />} tone="info" className="mt-2.5">
              {t("bk.importDesc")}
            </InfoNote>
          </div>
        </Panel>
      </div>

      {/* ---------------------------------------------------------- Reset */}
      <Panel className="overflow-hidden border-[color-mix(in_srgb,var(--danger)_24%,var(--border))]">
        <div className="flex flex-wrap items-center gap-3 p-3.5 sm:px-5">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[color-mix(in_srgb,var(--danger)_28%,transparent)] bg-[var(--danger-soft)] text-[var(--danger)]">
            <RotateCcw className="h-4.5 w-4.5" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="text-[12.5px] font-extrabold text-[var(--text)]">{t("bk.resetTitle")}</div>
            <div className="mt-0.5 text-[10px] leading-relaxed text-[var(--muted)]">{t("bk.resetDesc")}</div>
          </div>
          <Button variant="danger" size="sm" onClick={() => setResetOpen(true)} loading={resetProgress !== null}>
            <Trash2 className="h-3 w-3" /> {t("bk.resetBtn")}
          </Button>
        </div>
        {resetProgress !== null && (
          <div className="border-t border-[var(--border)] bg-[var(--danger-soft)] px-4 py-3 sm:px-5">
            <div className="mb-1 flex justify-between text-[9.5px] font-bold text-[var(--danger)]">
              <span>{t("bk.resetProgress")}</span>
              <span className="mono">{resetProgress}%</span>
            </div>
            <ProgressBar value={resetProgress} tone="danger" />
          </div>
        )}
        <div className="border-t border-[var(--border)] bg-[var(--panel-2)] px-4 py-2 text-[9px] text-[var(--faint)] sm:px-5">
          {t("bk.resetNote")}
        </div>
      </Panel>

      <div className="grid gap-3.5 xl:grid-cols-[1.45fr_1fr]">
        {/* ---------------------------------------------------- Registry */}
        <Panel className="overflow-hidden">
          <CardHeader
            icon={<KeyRound className="h-4 w-4" />}
            title={t("bk.registryTitle")}
            description={t("bk.registryDesc")}
            action={
              <span className="chip chip-accent !text-[8.5px]">
                <span className="live-dot !h-1.5 !w-1.5" /> {modifiedCount} {t("bk.modified")}
              </span>
            }
          />
          <div className="scroll-area max-h-[380px] overflow-auto">
            <table className="w-full min-w-[620px] border-collapse text-start">
              <thead className="sticky top-0 z-10 bg-[var(--panel-2)]">
                <tr className="text-[8.5px] font-extrabold tracking-wide text-[var(--faint)] uppercase">
                  <th className="px-3 py-2 text-start">{t("bk.colTweak")}</th>
                  <th className="px-3 py-2 text-start">{t("bk.colPath")}</th>
                  <th className="px-3 py-2 text-start">{t("bk.colValue")}</th>
                  <th className="px-3 py-2 text-start">{t("bk.colDefault")}</th>
                  <th className="px-3 py-2 text-end">{t("bk.colStatus")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {TWEAKS.map((tw) => {
                  const on = tweaks[tw.key];
                  const modified = on !== tw.defaultValue;
                  return (
                    <tr key={tw.key} className="transition-colors hover:bg-[var(--hover)]">
                      <td className="px-3 py-2">
                        <div className="text-[10.5px] font-bold text-[var(--text)]">{t(tw.labelKey)}</div>
                        <div className="mono mt-0.5 text-[8px] text-[var(--faint)]">{tw.valueName}</div>
                      </td>
                      <td className="max-w-[170px] px-3 py-2">
                        <div className="reg-path !text-[8px]">{tw.path}</div>
                      </td>
                      <td className="px-3 py-2">
                        <span className="mono text-[9px] font-bold text-[var(--accent)]">{on ? tw.onValue : tw.offValue}</span>
                      </td>
                      <td className="px-3 py-2">
                        <span className="mono text-[9px] text-[var(--faint)]">{tw.defaultValue ? tw.onValue : tw.offValue}</span>
                      </td>
                      <td className="px-3 py-2 text-end">
                        <span className={cn("chip !px-1.5 !py-0.5 !text-[8px]", modified ? "chip-accent" : "")}>
                          {modified ? t("bk.modified") : t("bk.stock")}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--panel-2)] px-4 py-2 text-[9px] text-[var(--faint)]">
            <span className="flex items-center gap-1.5">
              <Lock className="h-2.5 w-2.5" /> {t("th.policyNote")}
            </span>
            <span className="mono">18 keys monitored</span>
          </div>
        </Panel>

        {/* ---------------------------------------------------- Activity */}
        <Panel className="flex flex-col overflow-hidden">
          <CardHeader
            icon={<Activity className="h-4 w-4" />}
            title={t("bk.activityTitle")}
            description={t("bk.activityDesc")}
            action={
              <Button size="sm" variant="ghost" onClick={clearActivity} disabled={activity.length === 0}>
                <Eraser className="h-3 w-3" /> {t("bk.clearLog")}
              </Button>
            }
          />
          <div className="scroll-area max-h-[380px] flex-1 divide-y divide-[var(--border)]">
            {activity.length === 0 && (
              <div className="flex h-[220px] flex-col items-center justify-center gap-2 p-4 text-center">
                <Clock className="h-7 w-7 text-[var(--faint)] opacity-50" />
                <span className="text-[10.5px] text-[var(--muted)]">{t("bk.emptyActivity")}</span>
              </div>
            )}
            {activity.map((item) => (
              <div key={item.id} className="flex items-start gap-2.5 px-3.5 py-2.5">
                <span
                  className={cn(
                    "mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border",
                    item.tone === "success"
                      ? "border-[color-mix(in_srgb,var(--accent)_26%,transparent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                      : item.tone === "warning"
                        ? "border-[color-mix(in_srgb,var(--warn)_26%,transparent)] bg-[var(--warn-soft)] text-[var(--warn)]"
                        : item.tone === "error"
                          ? "border-[color-mix(in_srgb,var(--danger)_26%,transparent)] bg-[var(--danger-soft)] text-[var(--danger)]"
                          : "border-[var(--border)] bg-[var(--panel-3)] text-[var(--muted)]"
                  )}
                >
                  {item.tone === "success" ? <CheckCircle2 className="h-3 w-3" /> : <AlertTriangle className="h-3 w-3" />}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-[10.5px] leading-snug font-bold text-[var(--text)]">
                    {t(`act.${item.action}` as never)}
                    {item.nameKey ? <span className="text-[var(--muted)]"> · {t(item.nameKey as never)}</span> : null}
                  </div>
                  <div className="mt-0.5 flex items-center gap-1.5 text-[8.5px] text-[var(--faint)]">
                    <span className="mono">
                      {new Date(item.at).toLocaleTimeString(dateLocale, { hour: "2-digit", minute: "2-digit" })}
                    </span>
                    <span className="mono">{new Date(item.at).toLocaleDateString(dateLocale)}</span>
                    {item.meta && <span className="truncate">· {item.meta}</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="border-t border-[var(--border)] bg-[var(--panel-2)] px-4 py-2 text-[9px] text-[var(--faint)]">
            {activity.length} {t("common.items")} · {t("st.session")}
          </div>
        </Panel>
      </div>

      <Modal
        open={resetOpen}
        onClose={() => {
          setResetOpen(false);
          setResetText("");
        }}
        title={t("bk.resetModalTitle")}
        subtitle={t("bk.resetDesc")}
        icon={<RotateCcw className="h-4.5 w-4.5" />}
        width={480}
        footer={
          <>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setResetOpen(false);
                setResetText("");
              }}
            >
              {t("common.cancel")}
            </Button>
            <Button
              variant="danger"
              size="sm"
              disabled={resetText.trim().toUpperCase() !== "RESET"}
              onClick={() => {
                resetAll();
                setResetOpen(false);
                setResetText("");
              }}
            >
              <RotateCcw className="h-3.5 w-3.5" /> {t("bk.resetBtn")}
            </Button>
          </>
        }
      >
        <InfoNote icon={<AlertTriangle className="h-3.5 w-3.5" />} tone="danger">
          {t("bk.resetModalDesc")}
        </InfoNote>
        <div className="mt-3">
          <label className="mb-1.5 block text-[10px] font-extrabold tracking-wide text-[var(--muted)] uppercase">
            {t("bk.typeReset")}
          </label>
          <input
            value={resetText}
            onChange={(e) => setResetText(e.target.value)}
            placeholder="RESET"
            dir="ltr"
            className="field mono !text-center !text-[13px] tracking-[0.2em]"
            autoFocus
          />
          <div className="mt-1.5 text-[9px] text-[var(--faint)]">{t("bk.resetHint")}</div>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-1.5 text-center">
          {[
            { label: t("bk.includedTweaks"), value: TWEAKS.length },
            { label: t("bk.includedIcons"), value: 6 },
            { label: t("bk.includedTheme"), value: t(activePreset.nameKey) },
          ].map((s) => (
            <div key={s.label} className="rounded-lg border border-[var(--border)] bg-[var(--panel-3)]/60 p-2">
              <div className="text-[10px] font-extrabold text-[var(--text)]">{s.value}</div>
              <div className="truncate text-[8px] text-[var(--faint)]">{s.label}</div>
            </div>
          ))}
        </div>
      </Modal>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-2 text-[9.5px]">
      <span className="truncate text-[var(--faint)]">{label}</span>
      <span className="shrink-0 font-bold text-[var(--muted)]">{value}</span>
    </div>
  );
}
