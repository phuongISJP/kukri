import React from "react";
import { MonthStatus } from "@/types/refresh-status";
import StatusBadge from "./StatusBadge";

interface MonthStatusTableProps {
  className?: string;
  data: MonthStatus[];
}

export default function MonthStatusTable({
  className,
  data,
}: MonthStatusTableProps) {
  return data.length > 0 ? (
    <div
      className={`${className} overflow-x-auto border border-gray-300 rounded-lg overflow-hidden`}
    >
      <table className="min-w-full divide-y divide-gray-200 border border-gray-300 rounded-lg overflow-hidden">
        <thead>
          <tr>
            <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Month
            </th>
            <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Status
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {data.map((item, index) => (
            <tr key={index}>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                {item.month}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                <StatusBadge status={item.status} />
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
