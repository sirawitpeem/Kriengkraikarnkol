import { Camera, Layers } from "lucide-react";

export type AspectRatioType = "16:9" | "4:3" | "1:1" | "3:2" | "21:9";

interface ImagePlaceholderProps {
  aspectRatio?: AspectRatioType;
  label: string;
  sublabel?: string;
  recommendedPx?: string;
  badge?: string;
  className?: string;
  compact?: boolean;
}

const ASPECT_CLASSES: Record<AspectRatioType, string> = {
  "16:9": "aspect-video",
  "4:3": "aspect-[4/3]",
  "1:1": "aspect-square",
  "3:2": "aspect-[3/2]",
  "21:9": "aspect-[21/9]",
};

const DEFAULT_PX: Record<AspectRatioType, string> = {
  "16:9": "1600 × 900 px",
  "4:3": "1200 × 900 px",
  "1:1": "1000 × 1000 px",
  "3:2": "1200 × 800 px",
  "21:9": "1680 × 720 px",
};

export default function ImagePlaceholder({
  aspectRatio = "4:3",
  label,
  sublabel,
  recommendedPx,
  badge,
  className = "",
  compact = false,
}: ImagePlaceholderProps) {
  const pxHint = recommendedPx ?? DEFAULT_PX[aspectRatio];

  return (
    <div
      className={`placeholder-drafting relative w-full overflow-hidden rounded-lg border border-slate-300/90 text-slate-700 ${ASPECT_CLASSES[aspectRatio]} ${className}`}
      role="img"
      aria-label={label}
    >
      {/* มุมเส้นร่างแบบวิศวกรรม (Corner Framing Marks) */}
      <span
        className="pointer-events-none absolute top-2.5 left-2.5 h-3 w-3 border-t-2 border-l-2 border-primary/35"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute top-2.5 right-2.5 h-3 w-3 border-t-2 border-r-2 border-primary/35"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute bottom-2.5 left-2.5 h-3 w-3 border-b-2 border-l-2 border-primary/35"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute right-2.5 bottom-2.5 h-3 w-3 border-r-2 border-b-2 border-primary/35"
        aria-hidden="true"
      />

      {/* ป้ายระบุสัดส่วนภาพชัดเจนมุมซ้ายบน */}
      <div className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded bg-white/95 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-primary shadow-2xs ring-1 ring-slate-200">
        <Layers className="h-3 w-3 text-accent" />
        <span>อัตราส่วน {aspectRatio}</span>
        <span className="hidden text-slate-400 sm:inline">•</span>
        <span className="hidden font-normal text-slate-600 sm:inline">
          {pxHint}
        </span>
      </div>

      {badge && (
        <div className="absolute top-3 right-3 z-10 rounded bg-primary px-2.5 py-1 text-[11px] font-semibold text-white">
          {badge}
        </div>
      )}

      {/* เนื้อหากลางกล่อง Placeholder */}
      <div className="flex h-full w-full flex-col items-center justify-center p-5 text-center">
        <div
          className={`mb-2.5 flex items-center justify-center rounded-full border border-primary/15 bg-white text-primary shadow-2xs ${
            compact ? "h-9 w-9" : "h-12 w-12"
          }`}
        >
          <Camera className={compact ? "h-4 w-4" : "h-5 w-5"} strokeWidth={1.8} />
        </div>
        <p
          className={`max-w-xs font-semibold text-slate-800 ${
            compact ? "text-xs" : "text-sm"
          }`}
        >
          {label}
        </p>
        {sublabel && (
          <p className="mt-1 max-w-xs text-xs leading-relaxed text-slate-500">
            {sublabel}
          </p>
        )}
        <p className="mt-1.5 text-[11px] font-medium text-slate-500 sm:hidden">
          แนะนำขนาด {pxHint}
        </p>
      </div>
    </div>
  );
}
