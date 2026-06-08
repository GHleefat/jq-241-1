import type { HiveStatus } from "@/types";

const config: Record<
  HiveStatus,
  {
    label: string;
    dot: string;
    text: string;
    bg: string;
    border: string;
    bar: string;
  }
> = {
  normal: {
    label: "正常",
    dot: "bg-meadow-500",
    text: "text-meadow-600",
    bg: "bg-meadow-500/10",
    border: "border-meadow-500/30",
    bar: "bg-meadow-500",
  },
  warning: {
    label: "警告",
    dot: "bg-orange-500",
    text: "text-orange-600",
    bg: "bg-orange-500/10",
    border: "border-orange-500/30",
    bar: "bg-orange-500",
  },
  critical: {
    label: "异常",
    dot: "bg-red-500",
    text: "text-red-600",
    bg: "bg-red-500/10",
    border: "border-red-500/30",
    bar: "bg-red-500",
  },
};

interface Props {
  status: HiveStatus;
  variant?: "badge" | "bar";
  showLabel?: boolean;
}

export function StatusBadge({
  status,
  variant = "badge",
  showLabel = true,
}: Props) {
  const c = config[status];

  if (variant === "bar") {
    return (
      <div
        className={`absolute left-0 top-0 bottom-0 w-1.5 rounded-l-xl ${c.bar} ${
          status === "critical" ? "animate-pulse-slow" : ""
        }`}
      />
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${c.bg} ${c.text} ${c.border}`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${c.dot} ${
          status === "critical" ? "animate-pulse-slow" : ""
        }`}
      />
      {showLabel && c.label}
    </span>
  );
}

export function getStatusConfig(status: HiveStatus) {
  return config[status];
}
