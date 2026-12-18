import {
  useEffect,
  useId,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";
import { Check, ChevronRight, RotateCcw, Upload, X } from "lucide-react";
import { cn } from "../utils/cn";

/* ------------------------------------------------------------------ */
/* Button                                                              */
/* ------------------------------------------------------------------ */
type Variant = "primary" | "secondary" | "ghost" | "outline" | "danger";
type Size = "sm" | "md" | "icon";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  block?: boolean;
}

export function Button({
  variant = "secondary",
  size = "md",
  loading,
  block,
  className,
  children,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "btn",
        variant === "primary" && "btn-primary",
        variant === "secondary" && "btn-secondary",
        variant === "ghost" && "btn-ghost",
        variant === "outline" && "btn-outline",
        variant === "danger" && "btn-danger",
        size === "sm" && "btn-sm",
        size === "icon" && "btn-icon",
        block && "btn-block",
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" />
      )}
      {children}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Panel + headings                                                    */
/* ------------------------------------------------------------------ */
export function Panel({
  children,
  className,
  hover,
  glass,
}: {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glass?: boolean;
}) {
  return (
    <div className={cn(glass ? "panel-glass" : "panel", hover && "card-hover", "rounded-[18px]", className)}>
      {children}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-3", className)}>
      <div className="min-w-0">
        {eyebrow && (
          <div className="mb-1.5 text-[10px] font-extrabold tracking-[0.18em] text-[var(--accent)] uppercase">
            {eyebrow}
          </div>
        )}
        <h2 className="text-lg font-extrabold tracking-tight text-[var(--text)] sm:text-xl">{title}</h2>
        {description && <p className="mt-1 max-w-2xl text-[12.5px] leading-relaxed text-[var(--muted)]">{description}</p>}
      </div>
      {action && <div className="flex shrink-0 items-center gap-2">{action}</div>}
    </div>
  );
}

export function CardHeader({
  icon,
  title,
  description,
  action,
  className,
}: {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex items-start justify-between gap-3 border-b border-[var(--border)] px-4 py-3.5 sm:px-5", className)}>
      <div className="flex min-w-0 items-start gap-3">
        {icon && (
          <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-[10px] border border-[var(--border)] bg-[var(--panel-3)] text-[var(--accent)]">
            {icon}
          </span>
        )}
        <div className="min-w-0">
          <h3 className="text-[13.5px] font-extrabold text-[var(--text)]">{title}</h3>
          {description && <p className="mt-0.5 text-[11.5px] leading-relaxed text-[var(--muted)]">{description}</p>}
        </div>
      </div>
      {action && <div className="flex shrink-0 items-center gap-1.5">{action}</div>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Toggle                                                              */
/* ------------------------------------------------------------------ */
export function Toggle({
  checked,
  onChange,
  disabled,
  label,
}: {
  checked: boolean;
  onChange: () => void;
  disabled?: boolean;
  label?: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      className="toggle"
      data-on={checked}
      disabled={disabled}
      onClick={onChange}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Setting row                                                         */
/* ------------------------------------------------------------------ */
export function SettingRow({
  title,
  description,
  path,
  value,
  checked,
  onChange,
  icon,
  restart,
  caution,
  disabled,
  badge,
}: {
  title: string;
  description?: string;
  path?: string;
  value?: string;
  checked: boolean;
  onChange: () => void;
  icon?: ReactNode;
  restart?: boolean;
  caution?: boolean;
  disabled?: boolean;
  badge?: ReactNode;
}) {
  return (
    <div className="group flex items-start gap-3 px-4 py-3.5 transition-colors hover:bg-[var(--hover)] sm:px-5">
      {icon && (
        <span
          className={cn(
            "mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-[10px] border transition-colors",
            checked
              ? "border-[color-mix(in_srgb,var(--accent)_28%,transparent)] bg-[var(--accent-soft)] text-[var(--accent)]"
              : "border-[var(--border)] bg-[var(--panel-3)] text-[var(--faint)]"
          )}
        >
          {icon}
        </span>
      )}
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="text-[12.5px] font-bold text-[var(--text)]">{title}</span>
          {badge}
          {restart && (
            <span className="chip chip-warn !px-1.5 !py-0.5 !text-[9.5px]">
              <RotateCcw className="h-2.5 w-2.5" /> restart
            </span>
          )}
          {caution && <span className="chip !px-1.5 !py-0.5 !text-[9.5px]">advanced</span>}
        </div>
        {description && (
          <p className="mt-0.5 text-[11.5px] leading-relaxed text-[var(--muted)]">{description}</p>
        )}
        {path && (
          <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
            <span className="reg-path max-w-full">{path}</span>
            {value && (
              <span className="mono shrink-0 rounded-md border border-[var(--border)] bg-[var(--panel-3)] px-1.5 py-0.5 text-[10px] text-[var(--accent)]">
                {value}
              </span>
            )}
          </div>
        )}
      </div>
      <Toggle checked={checked} onChange={onChange} disabled={disabled} label={title} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Segmented control                                                   */
/* ------------------------------------------------------------------ */
export function Segmented<T extends string>({
  value,
  onChange,
  options,
  className,
}: {
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string; icon?: ReactNode }[];
  className?: string;
}) {
  return (
    <div className={cn("seg", className)} role="group">
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          className="seg-btn"
          data-active={value === opt.value}
          onClick={() => onChange(opt.value)}
        >
          {opt.icon}
          {opt.label}
        </button>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Progress                                                            */
/* ------------------------------------------------------------------ */
export function ProgressBar({
  value,
  tone,
  className,
  height,
}: {
  value: number;
  tone?: "accent" | "danger" | "info";
  className?: string;
  height?: number;
}) {
  return (
    <div
      className={cn("progress", className)}
      data-tone={tone === "danger" ? "danger" : tone === "info" ? "info" : undefined}
      style={height ? { height } : undefined}
      role="progressbar"
      aria-valuenow={Math.round(value)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <span style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  );
}

export function Ring({
  value,
  size = 92,
  stroke = 8,
  label,
  sublabel,
}: {
  value: number;
  size?: number;
  stroke?: number;
  label?: string;
  sublabel?: string;
}) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (Math.max(0, Math.min(100, value)) / 100) * circumference;
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="var(--panel-3)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="url(#ringGrad)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset .6s cubic-bezier(.2,.8,.2,1)" }}
        />
        <defs>
          <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--accent)" />
            <stop offset="100%" stopColor="var(--accent-2)" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute text-center">
        <div className="text-lg font-black leading-none text-[var(--text)]">{label ?? `${Math.round(value)}%`}</div>
        {sublabel && <div className="mt-1 text-[9px] font-bold tracking-wide text-[var(--muted)] uppercase">{sublabel}</div>}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Sparkline                                                           */
/* ------------------------------------------------------------------ */
export function Sparkline({
  data,
  color = "var(--accent)",
  height = 34,
  className,
}: {
  data: number[];
  color?: string;
  height?: number;
  className?: string;
}) {
  const id = useId().replace(/:/g, "");
  const width = 120;
  const max = Math.max(...data, 1);
  const min = Math.min(...data, 0);
  const range = max - min || 1;
  const points = data
    .map((v, i) => {
      const x = (i / Math.max(data.length - 1, 1)) * width;
      const y = height - ((v - min) / range) * (height - 4) - 2;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
  const area = `0,${height} ${points} ${width},${height}`;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" className={cn("w-full", className)} style={{ height }}>
      <defs>
        <linearGradient id={`spark-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.32" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={area} fill={`url(#spark-${id})`} />
      <polyline points={points} fill="none" stroke={color} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Modal                                                               */
/* ------------------------------------------------------------------ */
export function Modal({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
  icon,
  width = 520,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
  icon?: ReactNode;
  width?: number;
}) {
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[130] grid place-items-center p-4" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-black/55 backdrop-blur-[6px] animate-fade" onClick={onClose} />
      <div
        className="panel animate-rise relative z-10 w-full overflow-hidden shadow-2xl"
        style={{ maxWidth: width }}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] px-5 py-4">
          <div className="flex items-start gap-3">
            {icon && (
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-[color-mix(in_srgb,var(--accent)_26%,transparent)] bg-[var(--accent-soft)] text-[var(--accent)]">
                {icon}
              </span>
            )}
            <div>
              <h3 className="text-[15px] font-extrabold text-[var(--text)]">{title}</h3>
              {subtitle && <p className="mt-0.5 text-[11.5px] text-[var(--muted)]">{subtitle}</p>}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid h-8 w-8 place-items-center rounded-lg text-[var(--muted)] transition-colors hover:bg-[var(--hover)] hover:text-[var(--text)]"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="px-5 py-4">{children}</div>
        {footer && (
          <div className="flex flex-wrap items-center justify-end gap-2 border-t border-[var(--border)] bg-[var(--panel-2)] px-5 py-3.5">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* File drop / picker                                                  */
/* ------------------------------------------------------------------ */
export function FileDrop({
  accept,
  onFile,
  title,
  hint,
  fileName,
  buttonLabel,
  compact,
}: {
  accept: string;
  onFile: (file: File) => void;
  title: string;
  hint?: string;
  fileName?: string | null;
  buttonLabel: string;
  compact?: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [drag, setDrag] = useState(false);

  return (
    <div
      className={cn(
        "rounded-xl border border-dashed p-3 text-center transition-colors",
        drag
          ? "border-[var(--accent)] bg-[var(--accent-soft)]"
          : "border-[var(--border-strong)] bg-[var(--panel-3)]/50 hover:border-[var(--accent)]",
        compact && "py-2.5"
      )}
      onDragOver={(e) => {
        e.preventDefault();
        setDrag(true);
      }}
      onDragLeave={() => setDrag(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDrag(false);
        const file = e.dataTransfer.files?.[0];
        if (file) onFile(file);
      }}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) onFile(file);
          e.target.value = "";
        }}
      />
      <div className="flex flex-wrap items-center justify-center gap-2">
        <span className="grid h-8 w-8 place-items-center rounded-lg border border-[var(--border)] bg-[var(--panel)] text-[var(--accent)]">
          <Upload className="h-3.5 w-3.5" />
        </span>
        <div className="min-w-0 text-start">
          <div className="truncate text-[11.5px] font-bold text-[var(--text)]">{fileName || title}</div>
          {hint && <div className="mono truncate text-[9.5px] text-[var(--faint)]">{hint}</div>}
        </div>
        <Button size="sm" variant="secondary" onClick={() => inputRef.current?.click()} type="button">
          {buttonLabel}
        </Button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Misc                                                                */
/* ------------------------------------------------------------------ */
export function InfoNote({
  icon,
  children,
  tone = "info",
  className,
}: {
  icon?: ReactNode;
  children: ReactNode;
  tone?: "info" | "warning" | "success" | "danger";
  className?: string;
}) {
  const color =
    tone === "warning"
      ? "var(--warn)"
      : tone === "success"
        ? "var(--accent)"
        : tone === "danger"
          ? "var(--danger)"
          : "var(--info)";
  const bg =
    tone === "warning"
      ? "var(--warn-soft)"
      : tone === "success"
        ? "var(--accent-soft)"
        : tone === "danger"
          ? "var(--danger-soft)"
          : "var(--info-soft)";
  return (
    <div
      className={cn("flex items-start gap-2.5 rounded-xl border p-3 text-[11.5px] leading-relaxed", className)}
      style={{ borderColor: `color-mix(in srgb, ${color} 26%, transparent)`, background: bg, color }}
    >
      {icon && <span className="mt-0.5 shrink-0">{icon}</span>}
      <div className="min-w-0">{children}</div>
    </div>
  );
}

export function Kbd({ children }: { children: ReactNode }) {
  return (
    <span className="mono inline-flex h-5 min-w-5 items-center justify-center rounded border border-[var(--border-strong)] bg-[var(--panel-3)] px-1 text-[10px] text-[var(--muted)]">
      {children}
    </span>
  );
}

export function ArrowLink({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-1 text-[11.5px] font-bold text-[var(--accent)] transition-opacity hover:opacity-80"
    >
      {label}
      <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
    </button>
  );
}

export function CheckMark({ checked }: { checked: boolean }) {
  return (
    <span
      className={cn(
        "grid h-[18px] w-[18px] shrink-0 place-items-center rounded-[5px] border transition-colors",
        checked
          ? "border-transparent bg-[var(--accent)] text-[#04130e]"
          : "border-[var(--border-strong)] bg-[var(--panel-3)] text-transparent"
      )}
    >
      <Check className="h-3 w-3" strokeWidth={3.5} />
    </span>
  );
}

export function TextInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={cn("field", props.className)} />;
}
