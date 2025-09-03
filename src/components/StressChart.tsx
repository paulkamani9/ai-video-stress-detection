"use client";

import React, { useEffect, useState } from "react";
import { StressLineChart } from "@/components/ui/linechart";

interface StressHistoryPoint {
  value: number;
  timestamp: number;
  [key: string]: string | number | undefined;
}

interface StressChartProps {
  data: StressHistoryPoint[];
  height?: number;
  duration?: number; // Duration to display in ms (default 60s)
}

export function StressChart({
  data,
  height = 200,
  duration = 60000, // 60 seconds
}: StressChartProps) {
  const [visibleData, setVisibleData] = useState<StressHistoryPoint[]>([]);

  // Update visible data based on the time window
  useEffect(() => {
    if (data.length === 0) return;

    const now = Date.now();
    const startTime = now - duration;

    // Filter data to only show points within the time window
    const filtered = data.filter((point) => point.timestamp > startTime);
    setVisibleData(filtered);
  }, [data, duration]);

  return (
    <div className="w-full h-full bg-[var(--color-surface)] rounded-md p-2">
      {visibleData.length > 0 ? (
        <StressLineChart
          data={visibleData}
          height={height}
          colors={{
            line: "var(--color-primary)",
            grid: "var(--color-border)",
            text: "var(--color-muted)",
            background: "transparent",
            highZone: "var(--color-danger)",
            mediumZone: "var(--color-warning)",
            lowZone: "var(--color-success)",
          }}
        />
      ) : (
        <div className="flex items-center justify-center h-full">
          <p className="text-[var(--color-muted)] text-sm">No data available</p>
        </div>
      )}
    </div>
  );
}
