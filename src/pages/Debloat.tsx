import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  CircleSlash,
  Lock,
  Package,
  Play,
  RotateCcw,
  ShieldCheck,
  Terminal,
  Trash2,

} from "lucide-react";
import { useApp } from "../store";
import { useI18n } from "../i18n";
import { UWP_APPS } from "../data/config";
import { Button, CheckMark, Modal, Panel, CardHeader, SectionHeading, ProgressBar } from "../components/ui";
import { cn } from "../utils/cn";

export function Debloat() {
  const { t } = useI18n();
  const { settings, debloat, removeApps, restoreApps, pendingCount } = useApp();
  const [selected, setSelected] = useState<string[]>(() =>
    UWP_APPS.filter((a) => a.safe).map((a) => a.id)
  );
  const [confirmOpen, setConfirmOpen] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);

  const available = useMemo(() => UWP_APPS.filter((a) => !settings.removedApps.includes(a.id)), [settings.removedApps]);
  const safeAvailable = available.filter((a) => a.safe);
  const allSelected = safeAvailable.length > 0 && safeAvailable.every((a) => selected.includes(a.id));
  const selectedAvailable = selected.filter((id) => available.some((a) => a.id === id));
  const removedApps = UWP_APPS.filter((a) => settings.removedApps.includes(a.id));

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [debloat.log]);

  const toggle = (id: string) => {
    if (debloat.busy) return;
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const toggleAll = () => {
    if (debloat.busy) return;
    setSelected(allSelected ? [] : safeAvailable.map((a) => a.id));
  };

  return (
    <div className="mx-auto w-full max-w-[1360px] space-y-3.5 p-3 sm:p-4 lg:p-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <SectionHeading eyebrow="MODULE 05" title={t("db.title")} description={t("db.subtitle")} />
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="chip chip-accent">
            <ShieldCheck className="h-2.5 w-2.5" /> {t("common.safe")}
          </span>
          <span className="chip">Get-AppxPackage</span>
          {pendingCount > 0 && <span className="chip chip-warn">{pendingCount} {t("common.restartRequired")}</span>}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {[
          { icon: <Package className="h-3.5 w-3.5" />, label: t("db.appsInstalled"), value: `${available.length}`, color: "var(--info)" },
          { icon: <CheckCircle2 className="h-3.5 w-3.5" />, label: t("db.safeTitle"), value: `${safeAvailable.length}`, color: "var(--accent)" },
          { icon: <Play className="h-3.5 w-3.5" />, label: t("db.selectedApps"), value: `${selectedAvailable.length}`, color: "var(--accent-2)" },
          { icon: <Trash2 className="h-3.5 w-3.5" />, label: t("db.removedCount"), value: `${removedApps.length}`, color: "var(--danger)" },
        ].map((s) => (
          <Panel key={s.label} className="flex items-center gap-2.5 p-3">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-[var(--border)] bg-[var(--panel-3)]" style={{ color: s.color }}>
              {s.icon}
            </span>
            <div className="min-w-0">
              <div className="mono text-[16px] leading-none font-black text-[var(--text)]">{s.value}</div>
              <div className="mt-0.5 truncate text-[9px] font-bold text-[var(--faint)]">{s.label}</div>
            </div>
          </Panel>
        ))}
      </div>

      <div className="grid gap-3.5 xl:grid-cols-[1.5fr_1fr]">
        {/* --------------------------------------------------- Package list */}
        <Panel className="overflow-hidden">
          <CardHeader
            icon={<Package className="h-4 w-4" />}
            title={t("db.packages")}
            description={t("db.removeNote")}
            action={
              <Button size="sm" variant="ghost" onClick={toggleAll} disabled={debloat.busy}>
                {allSelected ? t("common.deselectAll") : t("common.selectAll")}
              </Button>
            }
          />
          <div className="flex flex-wrap items-center gap-2 border-b border-[var(--border)] bg-[var(--panel-2)] px-4 py-2.5 sm:px-5">
            <button
              type="button"
              onClick={toggleAll}
              disabled={debloat.busy}
              className="flex items-center gap-2 text-[10.5px] font-bold text-[var(--muted)] transition-colors hover:text-[var(--text)]"
            >
              <CheckMark checked={allSelected} />
              <span>{t("db.selectAllHint")}</span>
            </button>
            <div className="ms-auto flex items-center gap-1.5">
              {settings.removedApps.length > 0 && (
                <Button size="sm" variant="ghost" onClick={restoreApps} disabled={debloat.busy}>
                  <RotateCcw className="h-3 w-3" /> {t("db.restoreRemoved")}
                </Button>
              )}
              <Button
                size="sm"
                variant="danger"
                onClick={() => setConfirmOpen(true)}
                disabled={debloat.busy || selectedAvailable.length === 0}
                loading={debloat.busy}
              >
                <Trash2 className="h-3 w-3" />
                {debloat.busy ? t("db.removing") : `${t("db.removeSelected")}${selectedAvailable.length ? ` (${selectedAvailable.length})` : ""}`}
              </Button>
            </div>
          </div>

          <div className="divide-y divide-[var(--border)]">
            {available.map((app) => {
              const checked = selected.includes(app.id);
              const disabled = !app.safe || debloat.busy;
              return (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => toggle(app.id)}
                  disabled={disabled}
                  className={cn(
                    "flex w-full items-center gap-2.5 px-4 py-2.5 text-start transition-colors sm:px-5",
                    checked ? "bg-[var(--accent-soft)]/45" : "hover:bg-[var(--hover)]",
                    disabled && "cursor-not-allowed opacity-60"
                  )}
                >
                  <span className="shrink-0" aria-hidden="true">
                    <CheckMark checked={checked} />
                  </span>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-[var(--border)] bg-[var(--panel-3)] text-[12px] font-black text-[var(--muted)]">
                    {app.name.slice(0, 1)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="truncate text-[11.5px] font-bold text-[var(--text)]">{app.name}</span>
                      {!app.safe && (
                        <span className="chip !px-1.5 !py-0.5 !text-[8px]">
                          <Lock className="h-2 w-2" /> {t("db.protected")}
                        </span>
                      )}
                    </div>
                    <div className="mono truncate text-[8.5px] text-[var(--faint)]">{app.package}</div>
                  </div>
                  <span className="chip hidden !text-[8px] sm:inline-flex">{t(app.categoryKey)}</span>
                  <span className="mono hidden w-12 shrink-0 text-end text-[9px] text-[var(--faint)] md:block">{app.sizeMB} MB</span>
                  <span className={cn("chip shrink-0 !px-1.5 !py-0.5 !text-[8px]", app.safe ? "chip-accent" : "")}>
                    {app.safe ? t("db.statusReady") : t("common.protected")}
                  </span>
                </button>
              );
            })}
            {available.length === 0 && (
              <div className="flex flex-col items-center justify-center gap-2 px-4 py-10 text-center">
                <CheckCircle2 className="h-8 w-8 text-[var(--accent)]" />
                <div className="text-[12px] font-bold text-[var(--text)]">{t("db.removalDone")}</div>
                <div className="text-[10px] text-[var(--muted)]">{t("db.removedEmpty")}</div>
                <Button size="sm" variant="secondary" onClick={restoreApps}>
                  <RotateCcw className="h-3 w-3" /> {t("db.restoreRemoved")}
                </Button>
              </div>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2 border-t border-[var(--border)] bg-[var(--panel-2)] px-4 py-2.5 text-[9px] text-[var(--faint)] sm:px-5">
            <AlertTriangle className="h-2.5 w-2.5 text-[var(--warn)]" /> {t("db.safeBody")}
          </div>
        </Panel>

        {/* ------------------------------------------------------ Console */}
        <div className="space-y-3.5">
          <Panel className="overflow-hidden">
            <CardHeader
              icon={<Terminal className="h-4 w-4" />}
              title={t("db.logTitle")}
              description={t("db.removeNote")}
              action={
                <span className={cn("chip !px-1.5 !py-0.5 !text-[8px]", debloat.busy ? "chip-warn" : "")}>
                  <span className={cn("dot", debloat.busy ? "text-[var(--warn)]" : "text-[var(--accent)]")} />
                  {debloat.busy ? t("common.running") : t("common.ready")}
                </span>
              }
            />
            <div className="flex items-center gap-2 border-b border-[var(--border)] bg-[var(--panel-3)]/60 px-3 py-2">
              <span className="h-2 w-2 rounded-full bg-[#fb7185]/80" />
              <span className="h-2 w-2 rounded-full bg-[#fbbf24]/80" />
              <span className="h-2 w-2 rounded-full bg-[#34d399]/80" />
              <span className="mono ms-2 text-[8.5px] text-[var(--faint)]">powershell.exe · -NoProfile -WindowStyle Hidden</span>
            </div>
            <div ref={logRef} className="scroll-area h-[248px] space-y-1 overflow-y-auto bg-[#060a10] p-3 font-mono text-[9.5px] leading-relaxed sm:h-[300px]" dir="ltr">
              {debloat.log.length === 0 && (
                <div className="flex h-full flex-col items-center justify-center gap-2 text-center text-[var(--faint)]">
                  <Terminal className="h-7 w-7 opacity-40" />
                  <span className="max-w-[220px] text-[9.5px] leading-relaxed">{t("db.logEmpty")}</span>
                  <span className="rounded border border-[var(--border)] px-2 py-0.5 text-[8.5px]">CreateNoWindow = true</span>
                </div>
              )}
              {debloat.log.map((line, i) => (
                <div key={i} className="break-words">
                  <span className="text-[var(--accent)]">›</span>{" "}
                  <span className={line.startsWith("[ALG]") ? "text-[#7dd3fc]" : line.startsWith("PS ") ? "text-[#fbbf24]" : "text-[#cbd5e1]"}>
                    {line}
                  </span>
                </div>
              ))}
              {debloat.busy && (
                <div className="flex items-center gap-1.5 text-[var(--accent)]">
                  <span className="h-2.5 w-2.5 animate-spin rounded-full border border-[var(--accent)] border-t-transparent" />
                  Processing…
                </div>
              )}
            </div>
            {(debloat.busy || debloat.progress > 0) && (
              <div className="border-t border-[var(--border)] p-3">
                <div className="mb-1 flex justify-between text-[9px] font-bold text-[var(--muted)]">
                  <span>{t("db.progressLabel")}</span>
                  <span className="mono text-[var(--accent)]">{debloat.progress}%</span>
                </div>
                <ProgressBar value={debloat.progress} tone="danger" />
              </div>
            )}
          </Panel>

          <Panel className="overflow-hidden">
            <CardHeader icon={<ShieldCheck className="h-4 w-4" />} title={t("db.safeTitle")} description={t("db.safeBody")} />
            <div className="space-y-2 p-3">
              {[
                { icon: <ShieldCheck className="h-3.5 w-3.5" />, text: t("db.removeNote") },
                { icon: <CircleSlash className="h-3.5 w-3.5" />, text: "Microsoft Store, Security and Edge are protected." },
                { icon: <RotateCcw className="h-3.5 w-3.5" />, text: t("db.restoreNote") },
              ].map((row, i) => (
                <div key={i} className="flex items-start gap-2 text-[10px] leading-relaxed text-[var(--muted)]">
                  <span className="mt-0.5 text-[var(--accent)]">{row.icon}</span>
                  {row.text}
                </div>
              ))}
              {removedApps.length > 0 && (
                <div className="mt-1 rounded-lg border border-[var(--border)] bg-[var(--panel-3)]/60 p-2">
                  <div className="mb-1 text-[8.5px] font-extrabold tracking-wide text-[var(--faint)] uppercase">
                    {t("db.removedCount")} · {removedApps.length}
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {removedApps.map((app) => (
                      <span key={app.id} className="chip !px-1.5 !py-0.5 !text-[8px]">{app.name}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </Panel>
        </div>
      </div>

      <Modal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title={t("db.confirmTitle")}
        subtitle={t("db.removeNote")}
        icon={<Trash2 className="h-4.5 w-4.5" />}
        width={460}
        footer={
          <>
            <Button variant="secondary" size="sm" onClick={() => setConfirmOpen(false)}>
              {t("common.cancel")}
            </Button>
            <Button
              variant="danger"
              size="sm"
              onClick={() => {
                removeApps(selectedAvailable);
                setConfirmOpen(false);
              }}
            >
              <Trash2 className="h-3.5 w-3.5" /> {t("db.confirmAction")}
            </Button>
          </>
        }
      >
        <div className="flex items-start gap-3 rounded-xl border border-[color-mix(in_srgb,var(--warn)_28%,var(--border))] bg-[var(--warn-soft)] p-3">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--warn)]" />
          <div>
            <div className="text-[11.5px] font-bold text-[var(--text)]">
              {t("db.confirmBody", { count: selectedAvailable.length })}
            </div>
            <div className="mono mt-1.5 text-[9px] text-[var(--faint)]">
              Get-AppxPackage | Remove-AppxPackage
            </div>
          </div>
        </div>
        <div className="mt-2.5 flex flex-wrap gap-1">
          {UWP_APPS.filter((a) => selectedAvailable.includes(a.id)).map((a) => (
            <span key={a.id} className="chip !text-[9px]">{a.name}</span>
          ))}
        </div>
      </Modal>
    </div>
  );
}
