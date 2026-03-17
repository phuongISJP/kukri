import { RefreshStatusResponse } from "@/types/refresh-status";
import React from "react";
import { ArcProgress } from "./ArcProgress";
import IconHourglassTop from "../ui/icons/icon-hourglass-top";
import IconRotateClockwise from "../ui/icons/icon-rotate-clockwise";
import IconCheck from "../ui/icons/icon-check";
import IconPlus from "../ui/icons/icon-plus";

function formatDate(date?: string | number | Date) {
  if (!date) return "--";

  const parsed = new Date(date);
  if (isNaN(parsed.getTime())) return "--";

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(parsed);
}

interface RefreshStatusHeaderProps {
  data: RefreshStatusResponse["data"];
}
export default function RefreshStatusHeader({
  data,
}: RefreshStatusHeaderProps) {
  return (
    <div className="flex flex-col gap-6 xl:flex-row">
      {/* Status Section */}
      <div className="flex-3 grid grid-cols-2 gap-6">
        <div className="relative bg-white shadow-sm border border-gray-200 p-4 sm:p-6 rounded-lg space-y-2 flex flex-col justify-between">
          <h4 className="text-base font-medium text-gray-900">Total</h4>
          <p className="text-3xl md:text-6xl font-semibold text-gray-900">
            {data.summary.total}
          </p>
          <div className="absolute top-4 right-4 border border-gray-800 bg-gray-200 rounded-full p-2">
            <IconPlus className="w-5 h-5 sm:w-6 sm:h-6 text-gray-800" />
          </div>
        </div>
        <div className="relative bg-white shadow-sm border border-gray-200 p-4 sm:p-6 rounded-lg space-y-2 flex flex-col justify-between">
          <h4 className="text-base font-medium text-gray-900">Done</h4>
          <p className="text-3xl md:text-6xl font-semibold text-gray-900">
            {data.summary.done}
          </p>
          <div className="absolute top-4 right-4 border border-green-800 bg-green-200 rounded-full p-2">
            <IconCheck className="w-5 h-5 sm:w-6 sm:h-6 text-green-800" />
          </div>
        </div>
        <div className="relative bg-white shadow-sm border border-gray-200 p-4 sm:p-6 rounded-lg space-y-2 flex flex-col justify-between">
          <h4 className="text-base font-medium text-gray-900">In Progress</h4>
          <p className="text-3xl md:text-6xl font-semibold text-gray-900">
            {data.summary.inProgress}
          </p>
          <div className="absolute top-4 right-4 border border-blue-800 bg-blue-200 rounded-full p-2">
            <IconRotateClockwise className="w-5 h-5 sm:w-6 sm:h-6 text-blue-800" />
          </div>
        </div>
        <div className="relative bg-white shadow-sm border border-gray-200 p-4 sm:p-6 rounded-lg space-y-2 flex flex-col justify-between">
          <h4 className="text-base font-medium text-gray-900">Pending</h4>
          <p className="text-3xl md:text-6xl font-semibold text-gray-900">
            {data.summary.pending}
          </p>
          <div className="absolute top-4 right-4 border border-yellow-800 bg-yellow-200 rounded-full p-2">
            <IconHourglassTop className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-800" />
          </div>
        </div>
      </div>
      {/* Progress Section */}
      <div className="flex-2 bg-white shadow-sm border border-gray-200 p-4 rounded-lg">
        <h4 className="text-base font-medium text-gray-900">Progress</h4>
        <div className="w-full h-56">
          <ArcProgress
            value={data.summary.percentage}
            // subtitle={data.currentProcessing?.type}
          />
        </div>
        <div className="mt-2 space-y-1">
          <p className="text-sm text-gray-500">
            Current Processing: {data.currentProcessing?.type} -{" "}
            {data.currentProcessing?.month}
          </p>
          <p className="text-sm text-gray-500">
            Last Updated: {formatDate(data.lastUpdated)}
          </p>
        </div>
      </div>
    </div>
  );
}
