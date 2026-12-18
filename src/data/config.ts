import type { TKey } from "../i18n";

export interface TweakDef {
  key: string;
  group: "appearance" | "themes" | "performance";
  labelKey: TKey;
  descKey: TKey;
  path: string;
  valueName: string;
  onValue: string;
  offValue: string;
  defaultValue: boolean;
  restart?: boolean;
  risk?: "safe" | "caution";
}

export const TWEAKS: TweakDef[] = [
  {
    key: "classicMenu",
    group: "appearance",
    labelKey: "tweak.classicMenu",
    descKey: "tweak.classicMenuDesc",
    path: "HKCU\\Software\\Classes\\CLSID\\{86ca1aa0-34aa-4e8b-a509-50c905bae2a2}",
    valueName: "(Default)",
    onValue: "Empty — classic menu",
    offValue: "Blocked — compact menu",
    defaultValue: false,
    restart: true,
    risk: "safe",
  },
  {
    key: "taskbarBlur",
    group: "appearance",
    labelKey: "tweak.taskbarBlur",
    descKey: "tweak.taskbarBlurDesc",
    path: "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Advanced",
    valueName: "UseOLEDTaskbarTransparency",
    onValue: "0x1",
    offValue: "0x0",
    defaultValue: true,
    restart: true,
    risk: "safe",
  },
  {
    key: "taskbarAutoHide",
    group: "appearance",
    labelKey: "tweak.taskbarAutoHide",
    descKey: "tweak.taskbarAutoHideDesc",
    path: "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Advanced",
    valueName: "TaskbarAutoHide",
    onValue: "0x1",
    offValue: "0x0",
    defaultValue: false,
    restart: true,
    risk: "safe",
  },
  {
    key: "systemDark",
    group: "appearance",
    labelKey: "tweak.systemDark",
    descKey: "tweak.systemDarkDesc",
    path: "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Themes\\Personalize",
    valueName: "SystemUsesLightTheme",
    onValue: "0x0 (Dark)",
    offValue: "0x1 (Light)",
    defaultValue: true,
    restart: true,
    risk: "safe",
  },
  {
    key: "appsDark",
    group: "appearance",
    labelKey: "tweak.appsDark",
    descKey: "tweak.appsDarkDesc",
    path: "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Themes\\Personalize",
    valueName: "AppsUseLightTheme",
    onValue: "0x0 (Dark)",
    offValue: "0x1 (Light)",
    defaultValue: true,
    restart: true,
    risk: "safe",
  },
  {
    key: "startHideRec",
    group: "appearance",
    labelKey: "tweak.startHideRec",
    descKey: "tweak.startHideRecDesc",
    path: "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Advanced",
    valueName: "Start_IRecommend",
    onValue: "0x0",
    offValue: "0x1",
    defaultValue: false,
    restart: true,
    risk: "safe",
  },
  {
    key: "customLock",
    group: "themes",
    labelKey: "tweak.customLock",
    descKey: "tweak.customLockDesc",
    path: "HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\Personalization",
    valueName: "LockScreenImage",
    onValue: "C:\\Windows\\Web\\Screen\\lockscreen.jpg",
    offValue: "(not configured)",
    defaultValue: false,
    risk: "caution",
  },
  {
    key: "logonAcrylic",
    group: "themes",
    labelKey: "tweak.logonAcrylic",
    descKey: "tweak.logonAcrylicDesc",
    path: "HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\System",
    valueName: "DisableAcrylicBackgroundOnLogon",
    onValue: "0x1",
    offValue: "0x0",
    defaultValue: false,
    risk: "safe",
  },
  {
    key: "disableSpotlight",
    group: "themes",
    labelKey: "tweak.disableSpotlight",
    descKey: "tweak.disableSpotlightDesc",
    path: "HKCU\\Software\\Policies\\Microsoft\\Windows\\CloudContent",
    valueName: "DisableWindowsSpotlightFeatures",
    onValue: "0x1",
    offValue: "0x0",
    defaultValue: true,
    risk: "safe",
  },
  {
    key: "verboseStatus",
    group: "themes",
    labelKey: "tweak.verboseStatus",
    descKey: "tweak.verboseStatusDesc",
    path: "HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Policies\\System",
    valueName: "VerboseStatus",
    onValue: "0x1",
    offValue: "0x0",
    defaultValue: false,
    risk: "safe",
  },
  {
    key: "secureUx",
    group: "themes",
    labelKey: "tweak.secureUx",
    descKey: "tweak.secureUxDesc",
    path: "HKLM\\SYSTEM\\CurrentControlSet\\Services\\SecureUxTheme",
    valueName: "Start",
    onValue: "0x0 (in-memory)",
    offValue: "(service not installed)",
    defaultValue: true,
    risk: "caution",
  },
  {
    key: "ultimatePlan",
    group: "performance",
    labelKey: "tweak.ultimatePlan",
    descKey: "tweak.ultimatePlanDesc",
    path: "powercfg /setactive e9a42b02-d5df-448d-aa00-03f14749eb61",
    valueName: "ActiveScheme",
    onValue: "e9a42b02-d5df-448d-aa00-03f14749eb61",
    offValue: "381b4222-f694-41f0-9685-ff5bb260df2e",
    defaultValue: false,
    risk: "caution",
  },
  {
    key: "telemetry",
    group: "performance",
    labelKey: "tweak.telemetry",
    descKey: "tweak.telemetryDesc",
    path: "HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\DataCollection",
    valueName: "AllowTelemetry",
    onValue: "0x0 (Security)",
    offValue: "0x3 (Full)",
    defaultValue: true,
    risk: "safe",
  },
  {
    key: "diagnostic",
    group: "performance",
    labelKey: "tweak.diagnostic",
    descKey: "tweak.diagnosticDesc",
    path: "HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Policies\\DataCollection",
    valueName: "AllowTelemetry",
    onValue: "0x0 (Disabled)",
    offValue: "0x1 (Enabled)",
    defaultValue: true,
    risk: "safe",
  },
  {
    key: "webSearch",
    group: "performance",
    labelKey: "tweak.webSearch",
    descKey: "tweak.webSearchDesc",
    path: "HKCU\\Software\\Policies\\Microsoft\\Windows\\Explorer",
    valueName: "DisableSearchBoxSuggestions",
    onValue: "0x1",
    offValue: "0x0",
    defaultValue: true,
    risk: "safe",
  },
  {
    key: "showExtensions",
    group: "performance",
    labelKey: "tweak.showExtensions",
    descKey: "tweak.showExtensionsDesc",
    path: "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Advanced",
    valueName: "HideFileExt",
    onValue: "0x0 (Show)",
    offValue: "0x1 (Hide)",
    defaultValue: true,
    restart: true,
    risk: "safe",
  },
  {
    key: "showHidden",
    group: "performance",
    labelKey: "tweak.showHidden",
    descKey: "tweak.showHiddenDesc",
    path: "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Advanced",
    valueName: "Hidden",
    onValue: "0x1 (Show)",
    offValue: "0x2 (Hide)",
    defaultValue: false,
    restart: true,
    risk: "safe",
  },
];

export type TaskbarAlign = "center" | "left";
export type StartDensity = "pins" | "default" | "recs";
export type ThemePreset = "midnight" | "emerald" | "glass" | "classic";
export type PowerPlan = "balanced" | "ultimate";

export interface CleanerResult {
  temp: number;
  windowsTemp: number;
  prefetch: number;
}

export interface Settings {
  taskbarAlign: TaskbarAlign;
  startDensity: StartDensity;
  themePreset: ThemePreset;
  customThemeFile: string | null;
  lockImage: string | null;
  icons: Record<string, string | null>;
  powerPlan: PowerPlan;
  cleanerScan: CleanerResult | null;
  lastClean: number | null;
  removedApps: string[];
  lastExport: number | null;
}

export const DEFAULT_SETTINGS: Settings = {
  taskbarAlign: "center",
  startDensity: "default",
  themePreset: "midnight",
  customThemeFile: null,
  lockImage: null,
  icons: {
    thisPC: null,
    recycleEmpty: null,
    recycleFull: null,
    user: null,
    network: null,
    folder: null,
  },
  powerPlan: "balanced",
  cleanerScan: null,
  lastClean: null,
  removedApps: [],
  lastExport: null,
};

export const DEFAULT_TWEAKS: Record<string, boolean> = Object.fromEntries(
  TWEAKS.map((t) => [t.key, t.defaultValue])
);

export interface ThemePresetDef {
  id: ThemePreset;
  nameKey: TKey;
  descKey: TKey;
  accent: string;
  accent2: string;
  bg: string;
  surface: string;
  image: string;
  wallpaper: string;
}

export const THEME_PRESETS: ThemePresetDef[] = [
  {
    id: "midnight",
    nameKey: "th.midnight",
    descKey: "th.midnightDesc",
    accent: "#34d399",
    accent2: "#22d3ee",
    bg: "#080d13",
    surface: "#111a24",
    image: "/images/lock-bloom.jpg",
    wallpaper: "linear-gradient(135deg,#062a2a,#0b1a2a 55%,#123044)",
  },
  {
    id: "emerald",
    nameKey: "th.emerald",
    descKey: "th.emeraldDesc",
    accent: "#10b981",
    accent2: "#84cc16",
    bg: "#07130f",
    surface: "#0f2119",
    image: "/images/lock-bloom.jpg",
    wallpaper: "linear-gradient(135deg,#052e1b,#0a2018 55%,#134e2c)",
  },
  {
    id: "glass",
    nameKey: "th.glass",
    descKey: "th.glassDesc",
    accent: "#0b84d8",
    accent2: "#38bdf8",
    bg: "#eaf3fb",
    surface: "#ffffff",
    image: "/images/lock-bloom-light.jpg",
    wallpaper: "linear-gradient(135deg,#dbeafe,#eff6ff 55%,#cffafe)",
  },
  {
    id: "classic",
    nameKey: "th.classic10",
    descKey: "th.classicDesc",
    accent: "#0078d4",
    accent2: "#60a5fa",
    bg: "#0b1017",
    surface: "#151c26",
    image: "/images/lock-bloom.jpg",
    wallpaper: "linear-gradient(135deg,#1e293b,#0f172a 60%,#334155)",
  },
];

export interface IconSlot {
  id: string;
  nameKey: TKey;
  glyph: string;
  hint: string;
}

export const ICON_SLOTS: IconSlot[] = [
  { id: "thisPC", nameKey: "th.icon.thisPC", glyph: "🖥️", hint: "imageres.dll, 109" },
  { id: "recycleEmpty", nameKey: "th.icon.recycleEmpty", glyph: "🗑️", hint: "imageres.dll, 55" },
  { id: "recycleFull", nameKey: "th.icon.recycleFull", glyph: "♻️", hint: "imageres.dll, 54" },
  { id: "user", nameKey: "th.icon.user", glyph: "👤", hint: "shell32.dll, 44" },
  { id: "network", nameKey: "th.icon.network", glyph: "🌐", hint: "shell32.dll, 17" },
  { id: "folder", nameKey: "th.icon.folder", glyph: "📁", hint: "shell32.dll, 3" },
];

export interface UwpApp {
  id: string;
  name: string;
  package: string;
  sizeMB: number;
  categoryKey: TKey;
  safe: boolean;
  descriptionKey?: TKey;
}

export const UWP_APPS: UwpApp[] = [
  {
    id: "cortana",
    name: "Cortana",
    package: "Microsoft.549981C3F5F54",
    sizeMB: 84,
    categoryKey: "db.catCommunication",
    safe: true,
  },
  {
    id: "xbox-gamebar",
    name: "Xbox Game Bar",
    package: "Microsoft.XboxGamingOverlay",
    sizeMB: 210,
    categoryKey: "db.catGaming",
    safe: true,
  },
  {
    id: "xbox-console",
    name: "Xbox Console Companion",
    package: "Microsoft.XboxApp",
    sizeMB: 156,
    categoryKey: "db.catGaming",
    safe: true,
  },
  {
    id: "bing-weather",
    name: "Bing Weather",
    package: "Microsoft.BingWeather",
    sizeMB: 62,
    categoryKey: "db.catNews",
    safe: true,
  },
  {
    id: "bing-news",
    name: "Bing News",
    package: "Microsoft.BingNews",
    sizeMB: 74,
    categoryKey: "db.catNews",
    safe: true,
  },
  {
    id: "solitaire",
    name: "Microsoft Solitaire Collection",
    package: "Microsoft.MicrosoftSolitaireCollection",
    sizeMB: 198,
    categoryKey: "db.catEntertainment",
    safe: true,
  },
  {
    id: "gethelp",
    name: "Get Help",
    package: "Microsoft.GetHelp",
    sizeMB: 24,
    categoryKey: "db.catSupport",
    safe: true,
  },
  {
    id: "tips",
    name: "Tips",
    package: "Microsoft.Getstarted",
    sizeMB: 38,
    categoryKey: "db.catSupport",
    safe: true,
  },
  {
    id: "3dviewer",
    name: "3D Viewer",
    package: "Microsoft.Microsoft3DViewer",
    sizeMB: 320,
    categoryKey: "db.catUtilities",
    safe: true,
  },
  {
    id: "mixedreality",
    name: "Mixed Reality Portal",
    package: "Microsoft.MixedReality.Portal",
    sizeMB: 280,
    categoryKey: "db.catMixed",
    safe: true,
  },
  {
    id: "oneconnect",
    name: "Mobile Plans",
    package: "Microsoft.OneConnect",
    sizeMB: 12,
    categoryKey: "db.catCloud",
    safe: true,
  },
  {
    id: "skype",
    name: "Skype (consumer)",
    package: "Microsoft.SkypeApp",
    sizeMB: 108,
    categoryKey: "db.catCommunication",
    safe: true,
  },
  {
    id: "yourphone",
    name: "Phone Link",
    package: "Microsoft.YourPhone",
    sizeMB: 96,
    categoryKey: "db.catCloud",
    safe: false,
  },
  {
    id: "store",
    name: "Microsoft Store",
    package: "Microsoft.WindowsStore",
    sizeMB: 412,
    categoryKey: "db.catUtilities",
    safe: false,
  },
];

export const CLEANER_PATHS = {
  temp: "%temp%",
  windowsTemp: "C:\\Windows\\Temp",
  prefetch: "C:\\Windows\\Prefetch",
} as const;
