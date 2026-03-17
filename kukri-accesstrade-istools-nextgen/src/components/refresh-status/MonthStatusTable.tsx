import React from "react";
import { MonthStatus } from "@/types/refresh-status";
import StatusBadge from "./StatusBadge";

function formatDate(date?: string | number | Date) {
  if (!date) return "--";

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).format(new Date(date));
}

type MonthStatusWithType = MonthStatus & { type?: string };

interface MonthStatusTableProps {
  className?: string;
  data: MonthStatusWithType[];
}

export default function MonthStatusTable({
  className,
  data,
}: MonthStatusTableProps) {
  const hasTypeColumn = data.some((item) => item.type !== undefined);

  return data.length > 0 ? (
    <div
      className={`${className ?? ""} overflow-x-auto border border-gray-300 rounded-lg overflow-hidden`}
    >
      <table className="min-w-full divide-y divide-gray-200 border border-gray-300 rounded-lg overflow-hidden">
        <thead>
          <tr>
            {hasTypeColumn && (
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Type
              </th>
            )}
            <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Month
            </th>
            <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Status
            </th>
            <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Start time
            </th>
            <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              End time
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {data.map((item, index) => (
            <tr key={`${item.type ?? ""}-${item.yearMonth}-${index}`}>
              {hasTypeColumn && (
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-700">
                  {item.type}
                </td>
              )}
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                {item.month}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                <StatusBadge status={item.status} />
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {formatDate(item.startTime)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {formatDate(item.endTime)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  ) : (
    <p className="h-20 text-gray-500 mt-4 flex justify-center items-center text-center">
      No data available
    </p>
  );
}
