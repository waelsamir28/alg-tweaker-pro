import { useState } from "react";
import {
  AlertTriangle,
  BatteryFull,
  Calculator,
  Camera,
  ChevronRight,
  ClipboardPaste,
  Copy,
  ExternalLink,
  Folder,
  LayoutGrid,
  Mail,
  Monitor,
  Moon,
  MoreHorizontal,
  MousePointerClick,
  Music,
  PanelTop,
  Power,
  Rocket,
  Search,
  Settings2,
  Shield,
  Sparkles,
  Sun,
  Terminal,
  User,
  Volume2,
  Wifi,
} from "lucide-react";
import { useApp } from "../store";
import { useI18n } from "../i18n";
import { TWEAKS, type StartDensity, type TaskbarAlign } from "../data/config";
import { Button, Panel, CardHeader, SectionHeading, Segmented, SettingRow } from "../components/ui";
import { cn } from "../utils/cn";

const def = (key: string) => TWEAKS.find((t) => t.key === key)!;

export function Appearance() {
  const { t } = useI18n();
  const {
    tweaks,
    toggleTweak,
    settings,
    setTaskbarAlign,
    setStartDensity,
    pendingCount,
    restartExplorer,
    explorerRestarting,
    notify,
  } = useApp();

  const classicMenu = def("classicMenu");
  const blur = def("taskbarBlur");
  const autoHide = def("taskbarAutoHide");
  const hideRec = def("startHideRec");
  const systemDark = def("systemDark");
  const appsDark = def("appsDark");

  const recCount =
    settings.startDensity === "recs" ? 4 : settings.startDensity === "default" ? 2 : 0;
  const showRec = recCount > 0 && tweaks.startHideRec;

  return (
    <div className="mx-auto w-full max-w-[1360px] space-y-3.5 p-3 sm:p-4 lg:p-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <SectionHeading eyebrow="MODULE 02" title={t("app.title")} description={t("app.subtitle")} />
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="chip">
            <Settings2 className="h-2.5 w-2.5" /> HKCU
          </span>
          {pendingCount > 0 && (
            <Button size="sm" variant="secondary" onClick={restartExplorer} loading={explorerRestarting}>
              <Rocket className="h-3 w-3" /> {pendingCount} {t("common.restartRequired")}
            </Button>
          )}
        </div>
      </div>

      <div className="grid gap-3.5 xl:grid-cols-2">
        {/* ------------------------------------------------------- Taskbar */}
        <Panel className="overflow-hidden">
          <CardHeader
            icon={<PanelTop className="h-4 w-4" />}
            title={t("app.taskbarTitle")}
            description={t("app.taskbarDesc")}
            action={<span className="chip chip-accent !text-[8.5px]">{t("app.taskbarPreview")}</span>}
          />
          <div className="p-3.5">
            <div className="scan-line relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--panel-3)]/70 p-3">
              <div className="pointer-events-none absolute inset-0 opacity-40 [background:radial-gradient(circle_at_70%_20%,var(--accent-soft),transparent_60%)]" />
              <div className="relative mb-2 flex items-center justify-between text-[8.5px] font-bold text-[var(--faint)]">
                <span>Windows 11 · Desktop</span>
                <span className="mono">1920 × 1080</span>
              </div>
              <div
                className="mini-taskbar"
                data-blur={tweaks.taskbarBlur}
                style={{ justifyContent: settings.taskbarAlign === "center" ? "center" : "flex-start" }}
              >
                <span className="grid h-5 w-5 place-items-center rounded-[5px] bg-[linear-gradient(135deg,#60a5fa,#a78bfa)] text-[9px]">
                  ⊞
                </span>
                <span className="hidden h-5 items-center gap-1 rounded-[5px] bg-[var(--panel-3)] px-2 text-[8.5px] text-[var(--faint)] sm:flex">
                  <Search className="h-2.5 w-2.5" /> Search
                </span>
                <span className="h-5 w-5 rounded-[5px] bg-[color-mix(in_srgb,var(--accent)_28%,var(--panel-3))] ring-1 ring-[var(--accent)]/40" />
                <span className="h-5 w-5 rounded-[5px] bg-[var(--panel-3)]" />
                <span className="h-5 w-5 rounded-[5px] bg-[var(--panel-3)]" />
                <span className="h-5 w-5 rounded-[5px] bg-[var(--panel-3)]" />
                <div className="ms-auto flex items-center gap-1.5 text-[var(--muted)]">
                  <Wifi className="h-2.5 w-2.5" />
                  <Volume2 className="h-2.5 w-2.5" />
                  <BatteryFull className="h-2.5 w-2.5" />
                  <span className="mono ms-1 text-[8.5px] font-bold">10:42</span>
                </div>
              </div>
              <div className="mt-2 flex items-center justify-between text-[8.5px] text-[var(--faint)]">
                <span className="flex items-center gap-1">
                  <Sparkles className="h-2.5 w-2.5 text-[var(--accent)]" />
                  {tweaks.taskbarBlur ? t("common.enabled") : t("common.disabled")}
                </span>
                <span>{tweaks.taskbarAutoHide ? "Auto-hide ON" : "Always visible"}</span>
              </div>
            </div>
          </div>
          <div className="border-t border-[var(--border)]">
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-5">
              <div>
                <div className="text-[12px] font-bold text-[var(--text)]">{t("app.alignment")}</div>
                <div className="text-[10px] text-[var(--muted)]">TaskbarAl · HKCU\...\Advanced</div>
              </div>
              <Segmented<TaskbarAlign>
                value={settings.taskbarAlign}
                onChange={setTaskbarAlign}
                options={[
                  { value: "center", label: t("app.center"), icon: <LayoutGrid className="h-3 w-3" /> },
                  { value: "left", label: t("app.left"), icon: <PanelTop className="h-3 w-3" /> },
                ]}
              />
            </div>
            <div className="divide-y divide-[var(--border)] border-t border-[var(--border)]">
              <SettingRow
                title={t(blur.labelKey)}
                description={t(blur.descKey)}
                path={blur.path}
                value={blur.valueName}
                checked={tweaks.taskbarBlur}
                onChange={() => toggleTweak("taskbarBlur")}
                icon={<Sparkles className="h-3.5 w-3.5" />}
                restart
              />
              <SettingRow
                title={t(autoHide.labelKey)}
                description={t(autoHide.descKey)}
                path={autoHide.path}
                value={autoHide.valueName}
                checked={tweaks.taskbarAutoHide}
                onChange={() => toggleTweak("taskbarAutoHide")}
                icon={<PanelTop className="h-3.5 w-3.5" />}
                restart
              />
            </div>
          </div>
        </Panel>

        {/* ------------------------------------------------- Context menu */}
        <Panel className="flex flex-col overflow-hidden">
          <CardHeader
            icon={<MousePointerClick className="h-4 w-4" />}
            title={t("app.contextTitle")}
            description={t("app.contextDesc")}
            action={<span className="chip !text-[8.5px]">{t("app.contextPreview")}</span>}
          />
          <div className="flex flex-1 items-start justify-center p-3.5">
            <div className="mini-context w-full max-w-[240px]">
              {((tweaks.classicMenu
                ? [
                    { icon: <ExternalLink className="h-3 w-3" />, label: t("app.ctxOpen") },
                    { icon: <Shield className="h-3 w-3" />, label: t("app.ctxAdmin") },
                    { icon: <Terminal className="h-3 w-3" />, label: t("app.ctxTerminal") },
                    { icon: <Copy className="h-3 w-3" />, label: t("app.ctxCopy") },
                    { icon: <ClipboardPaste className="h-3 w-3" />, label: t("app.ctxPaste") },
                    { icon: <Settings2 className="h-3 w-3" />, label: t("app.ctxProperties") },
                  ]
                : [
                    { icon: <ExternalLink className="h-3 w-3" />, label: t("app.ctxOpen") },
                    { icon: <Shield className="h-3 w-3" />, label: t("app.ctxAdmin") },
                    { icon: <Terminal className="h-3 w-3" />, label: t("app.ctxTerminal") },
                    { icon: <MoreHorizontal className="h-3 w-3" />, label: t("app.ctxMore"), accent: true },
                  ]) as { icon: React.ReactNode; label: string; accent?: boolean }[]).map((item, i) => (
                <div
                  key={i}
                  className={cn("mini-context-item", item.accent && "text-[var(--accent)]")}
                  data-muted={item.accent ? undefined : undefined}
                >
                  <span className={cn("shrink-0", item.accent ? "text-[var(--accent)]" : "text-[var(--faint)]")}>{item.icon}</span>
                  {item.label}
                  {item.accent && <ChevronRight className="ms-auto h-3 w-3 rtl:rotate-180" />}
                </div>
              ))}
            </div>
          </div>
          <div className="border-t border-[var(--border)]">
            <SettingRow
              title={t(classicMenu.labelKey)}
              description={t(classicMenu.descKey)}
              path={classicMenu.path}
              value={classicMenu.valueName}
              checked={tweaks.classicMenu}
              onChange={() => toggleTweak("classicMenu")}
              icon={<MousePointerClick className="h-3.5 w-3.5" />}
              restart
            />
          </div>
        </Panel>

        {/* --------------------------------------------------- Start menu */}
        <Panel className="overflow-hidden">
          <CardHeader
            icon={<LayoutGrid className="h-4 w-4" />}
            title={t("app.startTitle")}
            description={t("app.startDesc")}
            action={<span className="chip !text-[8.5px]">{t("app.startPreview")}</span>}
          />
          <div className="p-3.5">
            <div className="mini-start">
              <div className="mb-2 flex h-7 items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--panel-3)] px-2">
                <Search className="h-3 w-3 text-[var(--faint)]" />
                <span className="truncate text-[9px] text-[var(--faint)]">{t("app.searchStart")}</span>
              </div>
              <div className="mb-1 flex items-center justify-between">
                <span className="text-[9px] font-extrabold text-[var(--text)]">{t("app.pinned")}</span>
                <span className="flex items-center gap-1 text-[8px] font-bold text-[var(--muted)]">
                  {t("common.all")} <ChevronRight className="h-2.5 w-2.5 rtl:rotate-180" />
                </span>
              </div>
              <div className="grid grid-cols-6 gap-1">
                {[
                  <Folder key="f" className="h-3.5 w-3.5 text-[#fbbf24]" />,
                  <Mail key="m" className="h-3.5 w-3.5 text-[#60a5fa]" />,
                  <Calculator key="c" className="h-3.5 w-3.5 text-[var(--muted)]" />,
                  <Music key="mu" className="h-3.5 w-3.5 text-[#f472b6]" />,
                  <Camera key="ca" className="h-3.5 w-3.5 text-[var(--muted)]" />,
                  <User key="u" className="h-3.5 w-3.5 text-[var(--accent)]" />,
                ]
                  .slice(0, settings.startDensity === "recs" ? 3 : settings.startDensity === "default" ? 4 : 6)
                  .map((icon, i) => (
                    <div key={i} className="mini-start-tile">
                      {icon}
                    </div>
                  ))}
              </div>
              {showRec && (
                <>
                  <div className="mb-1 mt-2 flex items-center justify-between">
                    <span className="text-[9px] font-extrabold text-[var(--text)]">{t("app.recommended")}</span>
                    <span className="text-[8px] text-[var(--faint)]">›</span>
                  </div>
                  <div className="space-y-1">
                    {[0, 1, 2].slice(0, recCount).map((i) => (
                      <div key={i} className="flex items-center gap-2 rounded-md px-1 py-1 hover:bg-[var(--hover)]">
                        <span className="grid h-5 w-5 place-items-center rounded bg-[var(--panel-3)]">
                          <span className="h-1.5 w-1.5 rounded-sm bg-[var(--accent)]/70" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="h-1.5 w-2/3 rounded-full bg-[var(--border-strong)]" />
                          <div className="mt-1 h-1 w-1/2 rounded-full bg-[var(--border)]" />
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
              <div className="mt-2 flex items-center justify-between border-t border-[var(--border)] pt-1.5">
                <span className="flex items-center gap-1.5 text-[9px] font-bold text-[var(--text)]">
                  <span className="grid h-4 w-4 place-items-center rounded-full bg-[var(--accent)] text-[7px] text-[#04130e]">WG</span>
                  Wael
                </span>
                <Power className="h-3 w-3 text-[var(--muted)]" />
              </div>
            </div>
          </div>
          <div className="border-t border-[var(--border)]">
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-5">
              <div>
                <div className="text-[12px] font-bold text-[var(--text)]">{t("app.density")}</div>
                <div className="text-[10px] text-[var(--muted)]">Start_Layout · HKCU\...\Advanced</div>
              </div>
              <Segmented<StartDensity>
                value={settings.startDensity}
                onChange={setStartDensity}
                options={[
                  { value: "pins", label: t("app.morePins") },
                  { value: "default", label: t("common.default") },
                  { value: "recs", label: t("app.moreRecs") },
                ]}
              />
            </div>
            <div className="border-t border-[var(--border)]">
              <SettingRow
                title={t(hideRec.labelKey)}
                description={t(hideRec.descKey)}
                path={hideRec.path}
                value={hideRec.valueName}
                checked={tweaks.startHideRec}
                onChange={() => toggleTweak("startHideRec")}
                icon={<LayoutGrid className="h-3.5 w-3.5" />}
                restart
              />
            </div>
          </div>
        </Panel>

        {/* -------------------------------------------------- Theme modes */}
        <Panel className="overflow-hidden">
          <CardHeader
            icon={tweaks.systemDark ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            title={t("app.themeModes")}
            description={t("app.themeModesDesc")}
            action={<span className="chip !text-[8.5px]">Personalize</span>}
          />
          <div className="divide-y divide-[var(--border)]">
            <SettingRow
              title={t(systemDark.labelKey)}
              description={t(systemDark.descKey)}
              path={systemDark.path}
              value={systemDark.valueName}
              checked={tweaks.systemDark}
              onChange={() => toggleTweak("systemDark")}
              icon={<Moon className="h-3.5 w-3.5" />}
              restart
            />
            <SettingRow
              title={t(appsDark.labelKey)}
              description={t(appsDark.descKey)}
              path={appsDark.path}
              value={appsDark.valueName}
              checked={tweaks.appsDark}
              onChange={() => toggleTweak("appsDark")}
              icon={<Sun className="h-3.5 w-3.5" />}
              restart
            />
          </div>
          <div className="flex flex-wrap items-center gap-2 border-t border-[var(--border)] bg-[var(--panel-2)] px-4 py-3 sm:px-5">
            <span className="flex items-center gap-1.5 text-[10px] font-bold text-[var(--warn)]">
              <AlertTriangle className="h-3 w-3" /> {t("app.pendingNote")}
            </span>
            <Button size="sm" variant="primary" className="ms-auto" onClick={restartExplorer} loading={explorerRestarting}>
              <Rocket className="h-3 w-3" /> {t("common.restartNow")}
            </Button>
          </div>
        </Panel>
      </div>

      {/* ---------------------------------------------- Classic shells */}
      <Panel className="overflow-hidden">
        <CardHeader
          icon={<Monitor className="h-4 w-4" />}
          title={t("app.shellsTitle")}
          description={t("app.shellsDesc")}
          action={<span className="chip !text-[8.5px]">{t("common.optional")}</span>}
        />
        <div className="grid gap-2.5 p-3.5 sm:grid-cols-2">
          <ShellBridge
            name="ExplorerPatcher"
            version="22621.3155"
            icon={<Monitor className="h-4 w-4" />}
            found
            onLaunch={() => notify("info", "common.running", { name: "ExplorerPatcher" })}
          />
          <ShellBridge
            name="Open-Shell"
            version="4.4.191"
            icon={<LayoutGrid className="h-4 w-4" />}
            found={false}
            onLaunch={() => notify("info", "common.running", { name: "Open-Shell" })}
          />
        </div>
        <div className="border-t border-[var(--border)] px-4 py-2.5 text-[10px] text-[var(--faint)] sm:px-5">{t("app.shellNote")}</div>
      </Panel>
    </div>
  );
}

function ShellBridge({
  name,
  version,
  icon,
  found,
  onLaunch,
}: {
  name: string;
  version: string;
  icon: React.ReactNode;
  found: boolean;
  onLaunch: () => void;
}) {
  const { t } = useI18n();
  const [status, setStatus] = useState<"idle" | "checking" | "done">("idle");

  const detect = () => {
    setStatus("checking");
    window.setTimeout(() => setStatus("done"), 950);
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--panel-3)]/50 p-3 transition-colors hover:border-[var(--border-strong)]">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] border border-[var(--border)] bg-[var(--panel)] text-[var(--accent)]">
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <span className="truncate text-[12px] font-extrabold text-[var(--text)]">{name}</span>
          <span className="mono text-[8.5px] text-[var(--faint)]">{version}</span>
        </div>
        <div className="mt-0.5 flex items-center gap-1.5 text-[9.5px] text-[var(--muted)]">
          {status === "checking" ? (
            <span className="flex items-center gap-1">
              <span className="h-2.5 w-2.5 animate-spin rounded-full border border-[var(--accent)] border-t-transparent" />
              {t("app.detecting")}
            </span>
          ) : found ? (
            <span className="flex items-center gap-1 text-[var(--accent)]">
              <span className="dot" /> {t("common.detected")} · C:\Program Files\{name}
            </span>
          ) : (
            <span>{t("common.notDetected")}</span>
          )}
        </div>
      </div>
      <div className="flex items-center gap-1.5">
        <Button size="sm" variant="secondary" onClick={detect} loading={status === "checking"}>
          {t("app.detect")}
        </Button>
        <Button size="sm" variant="primary" onClick={onLaunch} disabled={!found}>
          <ExternalLink className="h-3 w-3" /> {t("app.launch")}
        </Button>
      </div>
    </div>
  );
}
