import { useRef } from "react";
import {
  Check,
  Clock,

  Image as ImageIcon,
  Layers,
  Lock,
  Monitor,
  Paintbrush,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Upload,
  User,
  Wifi,
} from "lucide-react";
import { useApp } from "../store";
import { useI18n } from "../i18n";
import { ICON_SLOTS, THEME_PRESETS, TWEAKS } from "../data/config";
import { Button, FileDrop, InfoNote, Panel, CardHeader, SectionHeading, SettingRow } from "../components/ui";
import { cn } from "../utils/cn";

const def = (key: string) => TWEAKS.find((t) => t.key === key)!;

export function Themes() {
  const { t } = useI18n();
  const {
    theme,
    tweaks,
    toggleTweak,
    settings,
    applyThemePreset,
    setCustomThemeFile,
    applyCustomTheme,
    setIcon,
    resetIcons,
    rebuildIcons,
    iconsBusy,
    setLockImage,
  } = useApp();

  const secureUx = def("secureUx");
  const customLock = def("customLock");
  const acrylic = def("logonAcrylic");
  const spotlight = def("disableSpotlight");
  const verbose = def("verboseStatus");
  const lockPreview = settings.lockImage || (theme === "light" ? "/images/lock-bloom-light.jpg" : "/images/lock-bloom.jpg");
  const customCount = Object.values(settings.icons).filter(Boolean).length;

  return (
    <div className="mx-auto w-full max-w-[1360px] space-y-3.5 p-3 sm:p-4 lg:p-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <SectionHeading eyebrow="MODULE 03" title={t("th.title")} description={t("th.subtitle")} />
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="chip chip-accent">
            <Paintbrush className="h-2.5 w-2.5" /> {t("th.activeTheme")}: {t(THEME_PRESETS.find((p) => p.id === settings.themePreset)?.nameKey ?? "th.midnight")}
          </span>
          <span className="chip">{t("common.admin")} · HKLM</span>
        </div>
      </div>

      {/* ------------------------------------------------------- Presets */}
      <Panel className="overflow-hidden">
        <CardHeader
          icon={<Sparkles className="h-4 w-4" />}
          title={t("th.presetsTitle")}
          description={t("th.presetsDesc")}
          action={<span className="chip !text-[8.5px]">4 presets</span>}
        />
        <div className="grid gap-2.5 p-3.5 sm:grid-cols-2 xl:grid-cols-4">
          {THEME_PRESETS.map((preset) => {
            const active = settings.themePreset === preset.id;
            return (
              <div
                key={preset.id}
                className={cn(
                  "group overflow-hidden rounded-xl border bg-[var(--panel-3)]/40 transition-all hover:-translate-y-0.5",
                  active
                    ? "border-[var(--accent)] shadow-[0_0_0_1px_var(--accent-ring),0_16px_30px_-22px_var(--accent-ring)]"
                    : "border-[var(--border)] hover:border-[var(--border-strong)]"
                )}
              >
                <div className="relative h-[86px] overflow-hidden" style={{ background: preset.wallpaper }}>
                  <div className="absolute inset-0 grid place-items-center">
                    <div
                      className="w-[76%] overflow-hidden rounded-[5px] border border-white/20 p-1.5 shadow-lg backdrop-blur-sm"
                      style={{ background: "rgba(6,10,16,0.42)" }}
                    >
                      <div className="mb-1 flex items-center gap-1">
                        <span className="h-1 w-1 rounded-full bg-white/70" />
                        <span className="h-1 w-1 rounded-full bg-white/40" />
                        <span className="h-1 w-1 rounded-full bg-white/25" />
                        <span className="ms-auto h-1.5 w-5 rounded-sm" style={{ background: preset.accent }} />
                      </div>
                      <div className="h-1.5 w-2/3 rounded-full bg-white/40" />
                      <div className="mt-1 h-1.5 w-1/2 rounded-full bg-white/20" />
                    </div>
                  </div>
                  <div className="absolute inset-x-2 bottom-1.5 flex h-4 items-center justify-center gap-1 rounded-md border border-white/15 bg-black/25 backdrop-blur">
                    <span className="h-1.5 w-1.5 rounded-sm" style={{ background: preset.accent }} />
                    <span className="h-1.5 w-1.5 rounded-sm bg-white/30" />
                    <span className="h-1.5 w-1.5 rounded-sm bg-white/20" />
                    <span className="ms-2 h-1.5 w-4 rounded-sm bg-white/15" />
                  </div>
                  {active && (
                    <span className="absolute end-1.5 top-1.5 flex items-center gap-1 rounded-full bg-[#04130e]/70 px-1.5 py-0.5 text-[8px] font-extrabold text-[var(--accent)] backdrop-blur">
                      <Check className="h-2 w-2" /> {t("th.activeTheme")}
                    </span>
                  )}
                </div>
                <div className="p-2.5">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[11.5px] font-extrabold text-[var(--text)]">{t(preset.nameKey)}</span>
                    <span className="flex gap-1">
                      <span className="h-2.5 w-2.5 rounded-full border border-white/20" style={{ background: preset.accent }} />
                      <span className="h-2.5 w-2.5 rounded-full border border-white/20" style={{ background: preset.accent2 }} />
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-[9.5px] leading-relaxed text-[var(--muted)]">{t(preset.descKey)}</p>
                  <Button
                    size="sm"
                    variant={active ? "primary" : "secondary"}
                    block
                    className="mt-2"
                    onClick={() => applyThemePreset(preset.id)}
                    disabled={active}
                  >
                    {active ? <Check className="h-3 w-3" /> : <Paintbrush className="h-3 w-3" />}
                    {active ? t("th.activeTheme") : t("th.applyTheme")}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </Panel>

      <div className="grid gap-3.5 xl:grid-cols-2">
        {/* ------------------------------------------------ Custom theme */}
        <Panel className="overflow-hidden">
          <CardHeader
            icon={<Layers className="h-4 w-4" />}
            title={t("th.customTitle")}
            description={t("th.customDesc")}
            action={<span className="chip !text-[8.5px]">.theme</span>}
          />
          <div className="space-y-3 p-3.5">
            <FileDrop
              accept=".theme,.txt"
              onFile={(file) => setCustomThemeFile(file.name)}
              fileName={settings.customThemeFile}
              title={t("th.dropHint")}
              hint={t("th.dropFormats")}
              buttonLabel={t("th.browseFile")}
            />
            <div className="flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--panel-3)]/50 p-2">
              <span className="grid h-7 w-7 place-items-center rounded-md bg-[var(--accent-soft)] text-[var(--accent)]">
                <ShieldCheck className="h-3.5 w-3.5" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="text-[10px] font-bold text-[var(--text)]">SecureUxTheme</div>
                <div className="mono truncate text-[8.5px] text-[var(--faint)]">C:\Windows\Resources\Themes\SecureUxTheme.dll</div>
              </div>
              <span className="chip chip-accent !px-1.5 !py-0.5 !text-[8px]">
                {tweaks.secureUx ? t("common.active") : t("common.disabled")}
              </span>
            </div>
            <Button
              variant="primary"
              block
              onClick={applyCustomTheme}
              disabled={!settings.customThemeFile}
            >
              <Paintbrush className="h-3.5 w-3.5" /> {t("th.applyCustom")}
            </Button>
            <InfoNote icon={<ShieldCheck className="h-3.5 w-3.5" />} tone="info">
              {t("th.dropFormats")}
            </InfoNote>
          </div>
          <div className="border-t border-[var(--border)]">
            <SettingRow
              title={t(secureUx.labelKey)}
              description={t(secureUx.descKey)}
              path={secureUx.path}
              value={secureUx.valueName}
              checked={tweaks.secureUx}
              onChange={() => toggleTweak("secureUx")}
              icon={<ShieldCheck className="h-3.5 w-3.5" />}
              caution
            />
          </div>
        </Panel>

        {/* ------------------------------------------------------ Icons */}
        <Panel className="overflow-hidden">
          <CardHeader
            icon={<ImageIcon className="h-4 w-4" />}
            title={t("th.iconsTitle")}
            description={t("th.iconsDesc")}
            action={
              <span className="chip !text-[8.5px]">
                {customCount}/6 {t("th.iconCustom")}
              </span>
            }
          />
          <div className="grid gap-1.5 p-3 sm:grid-cols-2">
            {ICON_SLOTS.map((slot) => {
              const current = settings.icons[slot.id];
              return (
                <IconSlot
                  key={slot.id}
                  glyph={slot.glyph}
                  name={t(slot.nameKey)}
                  file={current}
                  defaultLabel={t("th.iconDefault")}
                  browseLabel={t("common.browse")}
                  onFile={(file) => setIcon(slot.id, file.name)}
                />
              );
            })}
          </div>
          <div className="flex flex-wrap items-center gap-2 border-t border-[var(--border)] bg-[var(--panel-2)] px-4 py-3 sm:px-5">
            <Button size="sm" variant="primary" onClick={rebuildIcons} loading={iconsBusy}>
              <RefreshCw className="h-3 w-3" /> {iconsBusy ? t("th.rebuilding") : t("th.rebuildCache")}
            </Button>
            <Button size="sm" variant="ghost" onClick={resetIcons}>
              <RotateCcw className="h-3 w-3" /> {t("th.resetIcons")}
            </Button>
            <span className="ms-auto hidden text-[9px] text-[var(--faint)] sm:block">{t("th.iconsNote")}</span>
          </div>
        </Panel>
      </div>

      {/* ------------------------------------------------- Lock & logon */}
      <Panel className="overflow-hidden">
        <CardHeader
          icon={<Lock className="h-4 w-4" />}
          title={t("th.lockTitle")}
          description={t("th.lockDesc")}
          action={<span className="chip !text-[8.5px]">HKLM policy</span>}
        />
        <div className="grid gap-3.5 p-3.5 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <div className="relative overflow-hidden rounded-xl border border-[var(--border)]">
              <img src={lockPreview} alt="Lock screen" className="h-[210px] w-full object-cover sm:h-[240px]" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/25" />
              <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3 text-white">
                <span className="flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[8.5px] font-bold backdrop-blur">
                  <Wifi className="h-2.5 w-2.5" /> ALG Net
                </span>
                <span className="rounded-full bg-white/15 px-2 py-0.5 text-[8.5px] font-bold backdrop-blur">
                  {t("th.lockPreview")}
                </span>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <div className="mono text-[30px] leading-none font-black tracking-tight">{t("th.lockTime")}</div>
                    <div className="mt-1 text-[10px] font-semibold opacity-85">{t("th.lockDate")}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="grid h-8 w-8 place-items-center rounded-full border border-white/30 bg-white/15 backdrop-blur">
                      <User className="h-4 w-4" />
                    </span>
                    <div className="text-end">
                      <div className="text-[11px] font-extrabold">{t("th.lockUser")}</div>
                      <div className="text-[8.5px] opacity-70">{t("th.lockSignedIn")}</div>
                    </div>
                  </div>
                </div>
              </div>
              {settings.lockImage && (
                <span className="absolute end-3 top-10 flex items-center gap-1 rounded-full bg-[#04130e]/60 px-2 py-0.5 text-[8px] font-bold text-[var(--accent)] backdrop-blur">
                  <Check className="h-2.5 w-2.5" /> {t("th.imageApplied")}
                </span>
              )}
            </div>
            <div className="mt-2.5">
              <FileDrop
                accept="image/*"
                onFile={(file) => {
                  const reader = new FileReader();
                  reader.onload = () => setLockImage(typeof reader.result === "string" ? reader.result : null);
                  reader.readAsDataURL(file);
                }}
                fileName={settings.lockImage ? t("th.imageApplied") : null}
                title={t("th.chooseImage")}
                hint={t("th.dropFormats")}
                buttonLabel={t("th.chooseImage")}
                compact
              />
            </div>
            <div className="mt-2 flex items-center gap-1.5 text-[9px] text-[var(--faint)]">
              <Lock className="h-2.5 w-2.5" /> {t("th.lockNote")}
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-[var(--border)]">
            <SettingRow
              title={t(customLock.labelKey)}
              description={t(customLock.descKey)}
              path={customLock.path}
              value={customLock.valueName}
              checked={tweaks.customLock}
              onChange={() => toggleTweak("customLock")}
              icon={<ImageIcon className="h-3.5 w-3.5" />}
              caution
            />
            <div className="border-t border-[var(--border)]">
              <SettingRow
                title={t(acrylic.labelKey)}
                description={t(acrylic.descKey)}
                path={acrylic.path}
                value={acrylic.valueName}
                checked={tweaks.logonAcrylic}
                onChange={() => toggleTweak("logonAcrylic")}
                icon={<Layers className="h-3.5 w-3.5" />}
              />
            </div>
            <div className="border-t border-[var(--border)]">
              <SettingRow
                title={t(spotlight.labelKey)}
                description={t(spotlight.descKey)}
                path={spotlight.path}
                value={spotlight.valueName}
                checked={tweaks.disableSpotlight}
                onChange={() => toggleTweak("disableSpotlight")}
                icon={<Sparkles className="h-3.5 w-3.5" />}
              />
            </div>
            <div className="border-t border-[var(--border)]">
              <SettingRow
                title={t(verbose.labelKey)}
                description={t(verbose.descKey)}
                path={verbose.path}
                value={verbose.valueName}
                checked={tweaks.verboseStatus}
                onChange={() => toggleTweak("verboseStatus")}
                icon={<Monitor className="h-3.5 w-3.5" />}
                caution
              />
            </div>
            <div className="flex items-center gap-2 border-t border-[var(--border)] bg-[var(--panel-2)] px-4 py-2.5 text-[9px] text-[var(--faint)]">
              <Clock className="h-2.5 w-2.5" /> {t("th.policyNote")}
            </div>
          </div>
        </div>
      </Panel>
    </div>
  );
}

function IconSlot({
  glyph,
  name,
  file,
  defaultLabel,
  browseLabel,
  onFile,
}: {
  glyph: string;
  name: string;
  file: string | null;
  defaultLabel: string;
  browseLabel: string;
  onFile: (file: File) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  return (
    <div className="flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--panel-3)]/50 p-2 transition-colors hover:border-[var(--border-strong)]">
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-[var(--border)] bg-[var(--panel)] text-base">
        {glyph}
      </span>
      <div className="min-w-0 flex-1">
        <div className="truncate text-[10.5px] font-bold text-[var(--text)]">{name}</div>
        <div className={cn("mono truncate text-[8.5px]", file ? "text-[var(--accent)]" : "text-[var(--faint)]")}>
          {file || defaultLabel}
        </div>
      </div>
      <input
        ref={input}
        type="file"
        accept=".ico,.png,.dll"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) onFile(f);
          e.target.value = "";
        }}
      />
      <button
        type="button"
        onClick={() => input.current?.click()}
        className="grid h-7 w-7 shrink-0 place-items-center rounded-md border border-[var(--border)] bg-[var(--panel)] text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
        aria-label={browseLabel}
        title={browseLabel}
      >
        <Upload className="h-3 w-3" />
      </button>
    </div>
  );
}
