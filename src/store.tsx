import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  DEFAULT_SETTINGS,
  DEFAULT_TWEAKS,
  TWEAKS,
  THEME_PRESETS,
  UWP_APPS,
  type CleanerResult,
  type PowerPlan,
  type Settings,
  type StartDensity,
  type TaskbarAlign,
  type ThemePreset,
} from "./data/config";

export type Tone = "success" | "error" | "info" | "warning";

export interface Toast {
  id: number;
  tone: Tone;
  key: string;
  params?: Record<string, string | number>;
  nameKey?: string;
}

export type ActivityAction =
  | "enabled"
  | "disabled"
  | "applied"
  | "removed"
  | "cleaned"
  | "exported"
  | "imported"
  | "reset"
  | "created"
  | "restarted"
  | "scanned"
  | "rebuilt"
  | "plan"
  | "theme"
  | "image"
  | "icon"
  | "updated";

export interface Activity {
  id: number;
  action: ActivityAction;
  nameKey?: string;
  meta?: string;
  at: number;
  tone: Tone;
}

export interface CleanerState {
  busy: "idle" | "scanning" | "cleaning";
  progress: number;
}

export interface DebloatState {
  busy: boolean;
  progress: number;
  log: string[];
  removedCount: number;
}

interface AppStore {
  theme: "midnight" | "light";
  toggleTheme: () => void;
  tweaks: Record<string, boolean>;
  settings: Settings;
  pendingKeys: string[];
  pendingCount: number;
  stats: {
    cpu: number;
    ram: number;
    diskFree: number;
    diskTotal: number;
    cpuHistory: number[];
    ramHistory: number[];
  };
  startedAt: number;
  toasts: Toast[];
  activity: Activity[];
  notify: (tone: Tone, key: string, params?: Record<string, string | number>, nameKey?: string) => void;
  dismissToast: (id: number) => void;
  addActivity: (action: ActivityAction, tone?: Tone, nameKey?: string, meta?: string) => void;
  toggleTweak: (key: string) => void;
  setSetting: <K extends keyof Settings>(key: K, value: Settings[K]) => void;
  applyThemePreset: (preset: ThemePreset) => void;
  setTaskbarAlign: (align: TaskbarAlign) => void;
  setStartDensity: (density: StartDensity) => void;
  setPowerPlan: (plan: PowerPlan) => void;
  setCustomThemeFile: (name: string | null) => void;
  applyCustomTheme: () => void;
  setIcon: (slot: string, file: string | null) => void;
  resetIcons: () => void;
  setLockImage: (dataUrl: string | null) => void;
  createRestorePoint: () => void;
  restoreProgress: number | null;
  restartExplorer: () => void;
  explorerRestarting: boolean;
  rebuildIcons: () => void;
  iconsBusy: boolean;
  cleaner: CleanerState;
  scanCleaner: () => void;
  cleanNow: () => void;
  enableUltimatePlan: () => void;
  planBusy: boolean;
  debloat: DebloatState;
  removeApps: (ids: string[]) => void;
  restoreApps: () => void;
  exportProfile: () => void;
  importProfile: (file: File) => Promise<number>;
  resetAll: () => void;
  resetProgress: number | null;
  clearActivity: () => void;
  isFullscreen: boolean;
  toggleFullscreen: () => void;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  aboutOpen: boolean;
  setAboutOpen: (open: boolean) => void;
}

const StoreContext = createContext<AppStore | null>(null);

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

function readTheme(): "midnight" | "light" {
  try {
    return localStorage.getItem("alg.theme") === "light" ? "light" : "midnight";
  } catch {
    return "midnight";
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<"midnight" | "light">(readTheme);
  const [tweaks, setTweaks] = useState<Record<string, boolean>>(DEFAULT_TWEAKS);
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [pendingKeys, setPendingKeys] = useState<string[]>([]);
  const [startedAt] = useState(() => Date.now());
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [activity, setActivity] = useState<Activity[]>([
    {
      id: 1,
      action: "created",
      meta: "Baseline",
      at: Date.now() - 1000 * 60 * 26,
      tone: "success",
    },
    {
      id: 2,
      action: "enabled",
      nameKey: "tweak.systemDark",
      at: Date.now() - 1000 * 60 * 12,
      tone: "info",
    },
  ]);

  const [restoreProgress, setRestoreProgress] = useState<number | null>(null);
  const [explorerRestarting, setExplorerRestarting] = useState(false);
  const [iconsBusy, setIconsBusy] = useState(false);
  const [resetProgress, setResetProgress] = useState<number | null>(null);
  const [planBusy, setPlanBusy] = useState(false);
  const [cleaner, setCleaner] = useState<CleanerState>({ busy: "idle", progress: 0 });
  const [debloat, setDebloat] = useState<DebloatState>({
    busy: false,
    progress: 0,
    log: [],
    removedCount: 0,
  });
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);

  const [stats, setStats] = useState(() => ({
    cpu: 34,
    ram: 48,
    diskFree: 184,
    diskTotal: 953,
    cpuHistory: Array.from({ length: 24 }, (_, i) => 26 + Math.round(Math.sin(i / 2) * 9 + 12)),
    ramHistory: Array.from({ length: 24 }, (_, i) => 44 + Math.round(Math.cos(i / 3) * 5)),
  }));

  const toastId = useRef(100);
  const activityId = useRef(100);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("alg.theme", theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setStats((prev) => {
        const nextCpu = clamp(prev.cpu + (Math.random() - 0.5) * 16, 9, 82);
        const nextRam = clamp(prev.ram + (Math.random() - 0.5) * 3, 38, 71);
        const nextDisk = clamp(prev.diskFree + (Math.random() - 0.5) * 1.4, 150, 210);
        return {
          ...prev,
          cpu: Math.round(nextCpu),
          ram: Math.round(nextRam),
          diskFree: Math.round(nextDisk * 10) / 10,
          cpuHistory: [...prev.cpuHistory.slice(-23), Math.round(nextCpu)],
          ramHistory: [...prev.ramHistory.slice(-23), Math.round(nextRam)],
        };
      });
    }, 2200);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    return () => timers.current.forEach((t) => window.clearTimeout(t));
  }, []);

  const registerTimer = (timer: number) => {
    timers.current.push(timer);
  };

  const notify = useCallback(
    (tone: Tone, key: string, params?: Record<string, string | number>, nameKey?: string) => {
      const id = toastId.current++;
      setToasts((prev) => [...prev.slice(-3), { id, tone, key, params, nameKey }]);
      const timer = window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4200);
      registerTimer(timer);
    },
    []
  );

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addActivity = useCallback(
    (action: ActivityAction, tone: Tone = "success", nameKey?: string, meta?: string) => {
      const id = activityId.current++;
      setActivity((prev) => [{ id, action, tone, nameKey, meta, at: Date.now() }, ...prev].slice(0, 60));
    },
    []
  );

  const clearActivity = useCallback(() => setActivity([]), []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "midnight" ? "light" : "midnight"));
  }, []);

  const toggleTweak = useCallback(
    (key: string) => {
      const def = TWEAKS.find((t) => t.key === key);
      if (!def) return;
      const next = !tweaks[key];
      setTweaks((prev) => ({ ...prev, [key]: next }));
      if (def.restart) {
        setPendingKeys((prev) =>
          next ? (prev.includes(key) ? prev : [...prev, key]) : prev.filter((k) => k !== key)
        );
      }
      addActivity(next ? "enabled" : "disabled", next ? "success" : "info", def.labelKey);
      notify(next ? "success" : "info", next ? "toast.tweakOn" : "toast.tweakOff", undefined, def.labelKey);
    },
    [tweaks, addActivity, notify]
  );

  const setSetting = useCallback(<K extends keyof Settings>(key: K, value: Settings[K]) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  }, []);

  const applyThemePreset = useCallback(
    (preset: ThemePreset) => {
      const def = THEME_PRESETS.find((p) => p.id === preset);
      if (!def) return;
      setSettings((prev) => ({ ...prev, themePreset: preset }));
      document.documentElement.style.setProperty("--accent", def.accent);
      document.documentElement.style.setProperty("--accent-2", def.accent2);
      document.documentElement.style.setProperty(
        "--accent-ring",
        `${def.accent}61`
      );
      document.documentElement.style.setProperty(
        "--accent-soft",
        `${def.accent}1f`
      );
      addActivity("theme", "success", def.nameKey);
      notify("success", "toast.themeApplied", undefined, def.nameKey);
    },
    [addActivity, notify]
  );

  const setTaskbarAlign = useCallback(
    (align: TaskbarAlign) => {
      setSettings((prev) => ({ ...prev, taskbarAlign: align }));
      addActivity("updated", "info", "app.alignment", align === "center" ? "Center" : "Left");
    },
    [addActivity]
  );

  const setStartDensity = useCallback(
    (density: StartDensity) => {
      setSettings((prev) => ({ ...prev, startDensity: density }));
      addActivity("updated", "info", "app.density", density);
    },
    [addActivity]
  );

  const setPowerPlan = useCallback(
    (plan: PowerPlan) => {
      setSettings((prev) => ({ ...prev, powerPlan: plan }));
      setTweaks((prev) => ({ ...prev, ultimatePlan: plan === "ultimate" }));
      addActivity("plan", "success", "tweak.ultimatePlan", plan === "ultimate" ? "Ultimate" : "Balanced");
      notify("success", plan === "ultimate" ? "toast.planEnabled" : "toast.planDisabled");
    },
    [addActivity, notify]
  );

  const enableUltimatePlan = useCallback(() => {
    if (planBusy) return;
    setPlanBusy(true);
    registerTimer(
      window.setTimeout(() => {
        setPlanBusy(false);
        setPowerPlan("ultimate");
      }, 1500)
    );
  }, [planBusy, setPowerPlan]);

  const setCustomThemeFile = useCallback((name: string | null) => {
    setSettings((prev) => ({ ...prev, customThemeFile: name }));
  }, []);

  const applyCustomTheme = useCallback(() => {
    if (!settings.customThemeFile) {
      notify("warning", "toast.themeFileMissing");
      return;
    }
    addActivity("theme", "success", undefined, settings.customThemeFile);
    notify("success", "toast.customThemeApplied");
  }, [settings.customThemeFile, addActivity, notify]);

  const setIcon = useCallback(
    (slot: string, file: string | null) => {
      setSettings((prev) => ({ ...prev, icons: { ...prev.icons, [slot]: file } }));
      const slotName = slot === "thisPC" ? "th.icon.thisPC" : `th.icon.${slot}`;
      if (file) {
        addActivity("icon", "success", slotName, file);
        notify("success", "toast.iconChanged", undefined, slotName);
      }
    },
    [addActivity, notify]
  );

  const resetIcons = useCallback(() => {
    setSettings((prev) => ({ ...prev, icons: { ...DEFAULT_SETTINGS.icons } }));
    addActivity("reset", "info", "th.resetIcons");
    notify("info", "th.iconsReset");
  }, [addActivity, notify]);

  const setLockImage = useCallback(
    (dataUrl: string | null) => {
      setSettings((prev) => ({ ...prev, lockImage: dataUrl }));
      setTweaks((prev) => ({ ...prev, customLock: Boolean(dataUrl) }));
      addActivity("image", dataUrl ? "success" : "info");
      notify("success", dataUrl ? "toast.imageChanged" : "toast.imageReset");
    },
    [addActivity, notify]
  );

  const createRestorePoint = useCallback(() => {
    if (restoreProgress !== null) return;
    setRestoreProgress(0);
    const started = Date.now();
    const timer = window.setInterval(() => {
      const elapsed = Date.now() - started;
      const pct = clamp(Math.round((elapsed / 1900) * 100), 0, 100);
      setRestoreProgress(pct);
      if (pct >= 100) {
        window.clearInterval(timer);
        setRestoreProgress(null);
        addActivity("created", "success", "dash.createRestore");
        notify("success", "toast.restoreCreated");
      }
    }, 120);
    registerTimer(timer);
  }, [restoreProgress, addActivity, notify]);

  const restartExplorer = useCallback(() => {
    if (explorerRestarting) return;
    setExplorerRestarting(true);
    setSidebarOpen(false);
    registerTimer(
      window.setTimeout(() => {
        setExplorerRestarting(false);
        setPendingKeys([]);
        addActivity("restarted", "success");
        notify("success", "toast.explorerRestarted");
      }, 1550)
    );
  }, [explorerRestarting, addActivity, notify]);

  const rebuildIcons = useCallback(() => {
    if (iconsBusy) return;
    setIconsBusy(true);
    registerTimer(
      window.setTimeout(() => {
        setIconsBusy(false);
        addActivity("rebuilt", "success");
        notify("success", "toast.iconsRebuilt");
      }, 1250)
    );
  }, [iconsBusy, addActivity, notify]);

  const scanCleaner = useCallback(() => {
    if (cleaner.busy !== "idle") return;
    setCleaner({ busy: "scanning", progress: 0 });
    const started = Date.now();
    const timer = window.setInterval(() => {
      const elapsed = Date.now() - started;
      const pct = clamp(Math.round((elapsed / 1700) * 100), 0, 100);
      setCleaner({ busy: "scanning", progress: pct });
      if (pct >= 100) {
        window.clearInterval(timer);
        const result: CleanerResult = {
          temp: 420 + Math.round(Math.random() * 640),
          windowsTemp: 180 + Math.round(Math.random() * 340),
          prefetch: 90 + Math.round(Math.random() * 180),
        };
        setSettings((prev) => ({ ...prev, cleanerScan: result }));
        setCleaner({ busy: "idle", progress: 0 });
        addActivity("scanned", "info", "pf.scanNow", `${result.temp + result.windowsTemp + result.prefetch} MB`);
        notify("info", "toast.scanDone");
      }
    }, 110);
    registerTimer(timer);
  }, [cleaner.busy, addActivity, notify]);

  const cleanNow = useCallback(() => {
    if (cleaner.busy !== "idle") return;
    if (!settings.cleanerScan) {
      notify("info", "pf.scanFirst");
      return;
    }
    setCleaner({ busy: "cleaning", progress: 0 });
    const started = Date.now();
    const timer = window.setInterval(() => {
      const elapsed = Date.now() - started;
      const pct = clamp(Math.round((elapsed / 1900) * 100), 0, 100);
      setCleaner({ busy: "cleaning", progress: pct });
      if (pct >= 100) {
        window.clearInterval(timer);
        const total =
          settings.cleanerScan!.temp + settings.cleanerScan!.windowsTemp + settings.cleanerScan!.prefetch;
        setSettings((prev) => ({ ...prev, cleanerScan: null, lastClean: Date.now() }));
        setCleaner({ busy: "idle", progress: 0 });
        addActivity("cleaned", "success", undefined, `${total} MB`);
        notify("success", "toast.cleanDone", { size: total });
      }
    }, 110);
    registerTimer(timer);
  }, [cleaner.busy, settings.cleanerScan, addActivity, notify]);

  const removeApps = useCallback(
    (ids: string[]) => {
      if (debloat.busy || ids.length === 0) return;
      const names = ids.map((id) => UWP_APPS.find((app) => app.id === id)?.name ?? id);
      setDebloat((prev) => ({
        ...prev,
        busy: true,
        progress: 0,
        log: [
          `PS C:\\Windows\\system32> Get-AppxPackage | Remove-AppxPackage`,
          `[ALG] Elevated session confirmed — current user scope`,
          `[ALG] ${ids.length} package(s) queued for removal`,
        ],
      }));
      let index = 0;
      const total = ids.length;
      const timer = window.setInterval(() => {
        index += 1;
        const progress = Math.round((index / total) * 100);
        setDebloat((prev) => ({
          ...prev,
          progress,
          log: [
            ...prev.log,
            `Remove-AppxPackage : ${names[index - 1] ?? `Package_${index}`} — removed (0x0)`,
            `Progress: ${progress}%`,
          ],
        }));
        if (index >= total) {
          window.clearInterval(timer);
          setSettings((prev) => ({ ...prev, removedApps: [...new Set([...prev.removedApps, ...ids])] }));
          setDebloat((prev) => ({
            ...prev,
            busy: false,
            progress: 100,
            removedCount: prev.removedCount + total,
            log: [...prev.log, `[ALG] Completed. ${total} package(s) removed.`],
          }));
          addActivity("removed", "success", undefined, `${total} apps`);
          notify("success", "toast.appRemoved", { count: total });
        }
      }, 650);
      registerTimer(timer);
    },
    [debloat.busy, addActivity, notify]
  );

  const restoreApps = useCallback(() => {
    setSettings((prev) => ({ ...prev, removedApps: [] }));
    setDebloat((prev) => ({ ...prev, removedCount: 0, log: [], progress: 0 }));
    addActivity("updated", "info", "db.restoreRemoved", "Appx packages");
    notify("info", "toast.appsRestored");
  }, [addActivity, notify]);

  const exportProfile = useCallback(() => {
    const profile = {
      app: "ALG-TWEAKER-PRO",
      version: "2.4.1",
      developer: "Eng. Wael El-Gamal",
      support: "01222355769",
      exportedAt: new Date().toISOString(),
      settings,
      tweaks,
      icons: settings.icons,
    };
    const blob = new Blob([JSON.stringify(profile, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    const stamp = new Date().toISOString().slice(0, 10);
    anchor.href = url;
    anchor.download = `ALG-Tweaker-Pro-${stamp}.json`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1200);
    setSettings((prev) => ({ ...prev, lastExport: Date.now() }));
    addActivity("exported", "success", "bk.exportTitle", `${Object.keys(tweaks).length} keys`);
    notify("success", "toast.exported");
  }, [settings, tweaks, addActivity, notify]);

  const importProfile = useCallback(
    async (file: File): Promise<number> => {
      const text = await file.text();
      let parsed: unknown;
      try {
        parsed = JSON.parse(text);
      } catch {
        notify("error", "toast.importInvalid");
        throw new Error("invalid json");
      }
      const profile = parsed as {
        app?: string;
        tweaks?: Record<string, unknown>;
        settings?: Partial<Settings>;
      };
      if (!profile || (profile.app !== "ALG-TWEAKER-PRO" && !profile.tweaks)) {
        notify("error", "toast.importInvalid");
        throw new Error("invalid profile");
      }
      const nextTweaks = { ...DEFAULT_TWEAKS };
      let count = 0;
      if (profile.tweaks) {
        for (const def of TWEAKS) {
          if (typeof profile.tweaks[def.key] === "boolean") {
            nextTweaks[def.key] = Boolean(profile.tweaks[def.key]);
            count += 1;
          }
        }
      }
      const nextSettings: Settings = {
        ...DEFAULT_SETTINGS,
        ...profile.settings,
        icons: { ...DEFAULT_SETTINGS.icons, ...(profile.settings?.icons ?? {}) },
        removedApps: Array.isArray(profile.settings?.removedApps)
          ? profile.settings!.removedApps.filter((id): id is string => typeof id === "string")
          : [],
        cleanerScan: null,
      };
      setTweaks(nextTweaks);
      setSettings(nextSettings);
      const preset = THEME_PRESETS.find((p) => p.id === nextSettings.themePreset);
      if (preset) applyThemePreset(preset.id);
      addActivity("imported", "success", "bk.importTitle", `${count} keys`);
      notify("success", "toast.imported", { count });
      return count;
    },
    [applyThemePreset, addActivity, notify]
  );

  const resetAll = useCallback(() => {
    if (resetProgress !== null) return;
    setResetProgress(0);
    const started = Date.now();
    const timer = window.setInterval(() => {
      const elapsed = Date.now() - started;
      const pct = clamp(Math.round((elapsed / 2300) * 100), 0, 100);
      setResetProgress(pct);
      if (pct >= 100) {
        window.clearInterval(timer);
        setTweaks(DEFAULT_TWEAKS);
        setSettings(DEFAULT_SETTINGS);
        setPendingKeys([]);
        setResetProgress(null);
        setDebloat({ busy: false, progress: 0, log: [], removedCount: 0 });
        document.documentElement.style.removeProperty("--accent");
        document.documentElement.style.removeProperty("--accent-2");
        document.documentElement.style.removeProperty("--accent-ring");
        document.documentElement.style.removeProperty("--accent-soft");
        addActivity("reset", "success");
        notify("success", "toast.resetDone");
      }
    }, 120);
    registerTimer(timer);
  }, [resetProgress, addActivity, notify]);

  const toggleFullscreen = useCallback(() => {
    const enter = async () => {
      try {
        if (document.fullscreenElement) {
          await document.exitFullscreen();
          setIsFullscreen(false);
          notify("info", "toast.fullscreenOff");
        } else if (document.documentElement.requestFullscreen) {
          await document.documentElement.requestFullscreen();
          setIsFullscreen(true);
          notify("info", "toast.fullscreenOn");
        } else {
          setIsFullscreen((prev) => !prev);
        }
      } catch {
        setIsFullscreen((prev) => !prev);
      }
    };
    void enter();
  }, [notify]);

  const value: AppStore = {
    theme,
    toggleTheme,
    tweaks,
    settings,
    pendingKeys,
    pendingCount: pendingKeys.length,
    stats,
    startedAt,
    toasts,
    activity,
    notify,
    dismissToast,
    addActivity,
    toggleTweak,
    setSetting,
    applyThemePreset,
    setTaskbarAlign,
    setStartDensity,
    setPowerPlan,
    setCustomThemeFile,
    applyCustomTheme,
    setIcon,
    resetIcons,
    setLockImage,
    createRestorePoint,
    restoreProgress,
    restartExplorer,
    explorerRestarting,
    rebuildIcons,
    iconsBusy,
    cleaner,
    scanCleaner,
    cleanNow,
    enableUltimatePlan,
    planBusy,
    debloat,
    removeApps,
    restoreApps,
    exportProfile,
    importProfile,
    resetAll,
    resetProgress,
    clearActivity,
    isFullscreen,
    toggleFullscreen,
    sidebarOpen,
    setSidebarOpen,
    aboutOpen,
    setAboutOpen,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useApp() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
