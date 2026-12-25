import React from "react";

type IconProps = {
  className?: string;
  size?: number;
  strokeWidth?: number;
};

const base = (size: number, strokeWidth: number, className?: string) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className,
  "aria-hidden": true,
});

export function BrandMark({ className, size = 20 }: IconProps) {
  return (
    <svg {...base(size, 1.8, className)}>
      <circle cx="12" cy="5" r="2.5" />
      <path d="M12 7.5V21" />
      <path d="M5 13a7 7 0 0 0 14 0" />
      <path d="M8.5 10.5h7" />
      <path d="M3.5 13H6" />
      <path d="M18 13h2.5" />
    </svg>
  );
}

export function AnchorIcon({ className, size = 20, strokeWidth = 1.6 }: IconProps) {
  return (
    <svg {...base(size, strokeWidth, className)}>
      <circle cx="12" cy="5" r="3" />
      <path d="M12 22V8" />
      <path d="M5 12H2a10 10 0 0 0 20 0h-3" />
    </svg>
  );
}

export function ShipIcon({ className, size = 20, strokeWidth = 1.6 }: IconProps) {
  return (
    <svg {...base(size, strokeWidth, className)}>
      <path d="M2 20c1.2.8 2.6.8 3.8 0 1.2-.8 2.6-.8 3.8 0 1.2.8 2.6.8 3.8 0 1.2-.8 2.6-.8 3.8 0 1.2.8 2.6.8 3.8 0" />
      <path d="M4 17 2.5 12.5 12 9l9.5 3.5L20 17" />
      <path d="M12 3v6" />
      <path d="M8 10.5V6h8v4.5" />
    </svg>
  );
}

export function ContainerIcon({ className, size = 20, strokeWidth = 1.6 }: IconProps) {
  return (
    <svg {...base(size, strokeWidth, className)}>
      <rect x="2" y="6" width="20" height="12" rx="2" />
      <path d="M6 6v12M10 6v12M14 6v12M18 6v12" />
    </svg>
  );
}

export function DropletIcon({ className, size = 20, strokeWidth = 1.6 }: IconProps) {
  return (
    <svg {...base(size, strokeWidth, className)}>
      <path d="M12 2.7 6.3 9a8 8 0 1 0 11.4 0L12 2.7Z" />
      <path d="M9.5 15.5a3.5 3.5 0 0 0 4.5 1" />
    </svg>
  );
}

export function FlameIcon({ className, size = 20, strokeWidth = 1.6 }: IconProps) {
  return (
    <svg {...base(size, strokeWidth, className)}>
      <path d="M12 3c.5 3 3.5 4.8 4.8 7.5A5.5 5.5 0 0 1 12 19a5.5 5.5 0 0 1-5-7.8c.4-.9 1.2-2 1.8-2.7.2 1.2.8 2.2 1.8 2.5-.5-2.6.2-5.4 1.4-8Z" />
    </svg>
  );
}

export function CarIcon({ className, size = 20, strokeWidth = 1.6 }: IconProps) {
  return (
    <svg {...base(size, strokeWidth, className)}>
      <path d="M5 17H3v-5l2.5-5h13L21 12v5h-2" />
      <circle cx="7.5" cy="17.5" r="2" />
      <circle cx="16.5" cy="17.5" r="2" />
      <path d="M9.5 17.5h5M3 12h18" />
    </svg>
  );
}

export function CompassIcon({ className, size = 20, strokeWidth = 1.6 }: IconProps) {
  return (
    <svg {...base(size, strokeWidth, className)}>
      <circle cx="12" cy="12" r="9.5" />
      <polygon points="16 8 14 14 8 16 10 10 16 8" />
    </svg>
  );
}

export function RadarIcon({ className, size = 20, strokeWidth = 1.6 }: IconProps) {
  return (
    <svg {...base(size, strokeWidth, className)}>
      <path d="M19.07 4.93A10 10 0 1 0 22 12" />
      <path d="M16.24 7.76a6 6 0 1 0 1.76 4.24" />
      <circle cx="12" cy="12" r="2" />
      <path d="M13.41 10.59 19 5" />
    </svg>
  );
}

export function ShieldIcon({ className, size = 20, strokeWidth = 1.6 }: IconProps) {
  return (
    <svg {...base(size, strokeWidth, className)}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

export function GlobeIcon({ className, size = 20, strokeWidth = 1.6 }: IconProps) {
  return (
    <svg {...base(size, strokeWidth, className)}>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M2.5 12h19" />
      <path d="M12 2.5a14.5 14.5 0 0 1 0 19 14.5 14.5 0 0 1 0-19Z" />
    </svg>
  );
}

export function LeafIcon({ className, size = 20, strokeWidth = 1.6 }: IconProps) {
  return (
    <svg {...base(size, strokeWidth, className)}>
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </svg>
  );
}

export function RulerIcon({ className, size = 20, strokeWidth = 1.6 }: IconProps) {
  return (
    <svg {...base(size, strokeWidth, className)}>
      <path d="M21.3 8.7 8.7 21.3a1 1 0 0 1-1.4 0l-4.6-4.6a1 1 0 0 1 0-1.4L15.3 2.7a1 1 0 0 1 1.4 0l4.6 4.6a1 1 0 0 1 0 1.4Z" />
      <path d="m7.5 10.5 2 2M10.5 7.5l2 2M13.5 4.5l2 2M4.5 13.5l2 2" />
    </svg>
  );
}

export function RouteIcon({ className, size = 20, strokeWidth = 1.6 }: IconProps) {
  return (
    <svg {...base(size, strokeWidth, className)}>
      <circle cx="6" cy="18" r="2.5" />
      <circle cx="18" cy="6" r="2.5" />
      <path d="M8.5 18h4a3.5 3.5 0 0 0 0-7h-1a3.5 3.5 0 0 1 0-7h4" />
    </svg>
  );
}

export function ArrowRightIcon({ className, size = 16, strokeWidth = 1.8 }: IconProps) {
  return (
    <svg {...base(size, strokeWidth, className)}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function ArrowUpRightIcon({ className, size = 16, strokeWidth = 1.8 }: IconProps) {
  return (
    <svg {...base(size, strokeWidth, className)}>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

export function PlusIcon({ className, size = 18, strokeWidth = 1.8 }: IconProps) {
  return (
    <svg {...base(size, strokeWidth, className)}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function CloseIcon({ className, size = 18, strokeWidth = 1.8 }: IconProps) {
  return (
    <svg {...base(size, strokeWidth, className)}>
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

export function CheckCircleIcon({ className, size = 18, strokeWidth = 1.6 }: IconProps) {
  return (
    <svg {...base(size, strokeWidth, className)}>
      <circle cx="12" cy="12" r="9.5" />
      <path d="m8.5 12.3 2.4 2.4 4.8-5.2" />
    </svg>
  );
}

export function SatelliteIcon({ className, size = 20, strokeWidth = 1.6 }: IconProps) {
  return (
    <svg {...base(size, strokeWidth, className)}>
      <path d="m13 7 4 4-6 6-4-4 6-6Z" />
      <path d="m16 4 4 4-2 2-4-4 2-2Z" />
      <path d="m4 16 4 4 2-2-4-4-2 2Z" />
      <path d="M3 10a7 7 0 0 1 7-7" />
      <path d="M7 10a3 3 0 0 1 3-3" />
    </svg>
  );
}

export function CpuIcon({ className, size = 20, strokeWidth = 1.6 }: IconProps) {
  return (
    <svg {...base(size, strokeWidth, className)}>
      <rect x="6" y="6" width="12" height="12" rx="2" />
      <rect x="9.5" y="9.5" width="5" height="5" rx="0.5" />
      <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
    </svg>
  );
}

export function LayersIcon({ className, size = 20, strokeWidth = 1.6 }: IconProps) {
  return (
    <svg {...base(size, strokeWidth, className)}>
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 12 12 17 22 12" />
      <polyline points="2 17 12 22 22 17" />
    </svg>
  );
}
