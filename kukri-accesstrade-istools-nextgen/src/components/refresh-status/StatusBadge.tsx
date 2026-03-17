import { RefreshStatus } from "@/types/refresh-status";
import React from "react";

const STATUS_CONFIG = {
  pending: {
    label: "Pending",
    icon: "⏳",
    bgClass: "bg-gray-100",
    textClass: "text-gray-600",
  },
  "in-progress": {
    label: "In Progress",
    icon: "🔄",
    bgClass: "bg-blue-100",
    textClass: "text-blue-600",
  },
  done: {
    label: "Done",
    icon: "✅",
    bgClass: "bg-green-100",
    textClass: "text-green-600",
  },
};

export default function StatusBadge({
  status,
  className,
}: {
  status: RefreshStatus;
  className?: string;
}) {
  const config = STATUS_CONFIG[status];
  return (
    <span
      className={`${config.bgClass} ${config.textClass} px-3 py-1.5 rounded ${className ?? ""}`}
    >
      {config.icon} {config.label}
    </span>
  );
}
