import React from "react";

type TabType =
  | "all"
  | "conversionConfirmed"
  | "conversionOccurred"
  | "clickLog";

type TabCounts = {
  all?: number;
  conversionConfirmed?: number;
  conversionOccurred?: number;
  clickLog?: number;
};

interface RefreshStatusTabsProps {
  className?: string;
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  counts?: TabCounts;
}

export default function RefreshStatusTabs({
  className,
  activeTab,
  onTabChange,
  counts,
}: RefreshStatusTabsProps) {
  const getTabClassName = (tab: TabType) => {
    const baseClass =
      "p-2 px-3 font-medium text-sm rounded-lg transition-colors flex";
    const activeClass =
      activeTab === tab
        ? "bg-black/80 text-white"
        : "bg-gray-100 text-gray-700 hover:bg-gray-200";
    return `${baseClass} ${activeClass}`;
  };

  const renderBadge = (count?: number, active?: boolean) => {
    if (count === undefined) return null;

    return (
      <span
        className={`ml-2 text-xs px-2 py-0.5 rounded-full
        ${active ? "bg-white/20 text-white" : "bg-gray-300 text-gray-800"}`}
      >
        {count > 99 ? "99+" : count}
      </span>
    );
  };

  return (
    <div
      className={`flex gap-4 items-center flex-wrap sm:flex-nowrap ${className}`}
    >
      <button
        className={getTabClassName("all")}
        onClick={() => onTabChange("all")}
      >
        All
        {renderBadge(counts?.all, activeTab === "all")}
      </button>
      <button
        className={getTabClassName("conversionConfirmed")}
        onClick={() => onTabChange("conversionConfirmed")}
      >
        <span className="flex shrink-0 gap-1">
          <span className="hidden md:block">Conversion</span>{" "}
          <span>Confirmed</span>
        </span>
        {renderBadge(
          counts?.conversionConfirmed,
          activeTab === "conversionConfirmed",
        )}
      </button>
      <button
        className={getTabClassName("conversionOccurred")}
        onClick={() => onTabChange("conversionOccurred")}
      >
        <p className="flex shrink-0 gap-1">
          <span className="hidden md:block">Conversion</span>{" "}
          <span>Occurred</span>
        </p>
        {renderBadge(
          counts?.conversionOccurred,
          activeTab === "conversionOccurred",
        )}
      </button>
      <button
        className={getTabClassName("clickLog")}
        onClick={() => onTabChange("clickLog")}
      >
        <p className="flex shrink-0 gap-1">
          <span>Click</span> <span className="hidden md:block">Log</span>
        </p>
        {renderBadge(counts?.clickLog, activeTab === "clickLog")}
      </button>
    </div>
  );
}
