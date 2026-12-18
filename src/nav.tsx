import {
  Gauge,
  Image,
  LayoutDashboard,
  Palette,
  Trash2,
  HardDriveDownload,
  type LucideIcon,
} from "lucide-react";
import type { TKey } from "./i18n";

export type TabKey = "dashboard" | "appearance" | "themes" | "performance" | "debloat" | "backup";

export interface NavItem {
  key: TabKey;
  labelKey: TKey;
  icon: LucideIcon;
}

export const NAV_ITEMS: NavItem[] = [
  { key: "dashboard", labelKey: "nav.dashboard", icon: LayoutDashboard },
  { key: "appearance", labelKey: "nav.appearance", icon: Palette },
  { key: "themes", labelKey: "nav.themes", icon: Image },
  { key: "performance", labelKey: "nav.performance", icon: Gauge },
  { key: "debloat", labelKey: "nav.debloat", icon: Trash2 },
  { key: "backup", labelKey: "nav.backup", icon: HardDriveDownload },
];
