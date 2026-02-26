"use client";
import MonthStatusTable from "@/components/refresh-status/MonthStatusTable";
import RefreshStatusHeader from "@/components/refresh-status/RefreshStatusHeader";
import RefreshStatusTabs from "@/components/refresh-status/RefreshStatusTabs";
import { PageContainer } from "@/components/ui/PageContainer";
import { PageTitle } from "@/components/ui/PageTitle";
import { LoadingSpinner } from "@/components/ui/tailwind";
import { useRefreshStatus } from "@/hooks/useRefreshStatus";
import React, { useState } from "react";

type TabType =
  | "all"
  | "conversionConfirmed"
  | "conversionOccurred"
  | "clickLog";

export default function RefreshStatusPage() {
  const { data, isLoading, isError, error } = useRefreshStatus();
  const [activeTab, setActiveTab] = useState<TabType>("all");

  if (isLoading) {
    return <LoadingSpinner message="Loading refresh status data..." />;
  }

  if (isError) {
    return <div>Error: {error?.message}</div>;
  }

  if (!data) {
    return <div>No data available</div>;
  }

  const getTabData = () => {
    switch (activeTab) {
      case "all":
        return [
          ...data.conversionConfirmed.map((item) => ({ ...item, type: "Conversion Confirmed" as const })),
          ...data.conversionOccurred.map((item) => ({ ...item, type: "Conversion Occurred" as const })),
          ...data.clickLog.map((item) => ({ ...item, type: "Click Log" as const })),
        ];
      case "conversionConfirmed":
        return data.conversionConfirmed;
      case "conversionOccurred":
        return data.conversionOccurred;
      case "clickLog":
        return data.clickLog;
      default:
        return [];
    }
  };

  return (
    <PageContainer>
      <PageTitle>Data Refresh Status</PageTitle>
      <RefreshStatusHeader data={data} />
      <div className="bg-white shadow-sm border border-gray-200 p-4 sm:p-6 rounded-lg">
        <RefreshStatusTabs
          activeTab={activeTab}
          onTabChange={setActiveTab}
          counts={{
            all:data.summary.total,
            conversionConfirmed: data.conversionConfirmed.length,
            conversionOccurred: data.conversionOccurred.length,
            clickLog: data.clickLog.length,
          }}
        />
        <MonthStatusTable className="mt-4" data={getTabData()} />
      </div>
    </PageContainer>
  );
}
