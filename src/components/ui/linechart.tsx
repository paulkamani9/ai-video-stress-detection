"use client";

import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  ReferenceLine,
} from "recharts";

interface DataPoint {
  name?: string;
  timestamp: number;
  value: number;
  [key: string]: string | number | undefined;
}

interface StressLineChartProps {
  data: DataPoint[];
  width?: number | string;
  height?: number;
  colors?: {
    line?: string;
    grid?: string;
    text?: string;
    background?: string;
    highZone?: string;
    mediumZone?: string;
    lowZone?: string;
  };
}

export function StressLineChart({
  data,
  width = "100%",
  height = 300,
  colors = {
    line: "var(--color-primary)",
    grid: "var(--color-border)",
    text: "var(--color-muted)",
    background: "transparent",
    highZone: "var(--color-danger)",
    mediumZone: "var(--color-warning)",
    lowZone: "var(--color-success)",
  },
}: StressLineChartProps) {
  // Format timestamp to display readable time on hover
  const formatXAxis = (timestamp: number) => {
    const date = new Date(timestamp);
    return `${date.getHours()}:${String(date.getMinutes()).padStart(
      2,
      "0"
    )}:${String(date.getSeconds()).padStart(2, "0")}`;
  };

  // Process data to ensure we have readable labels for each point
  const processedData = data.map((point) => ({
    ...point,
    name: point.name || formatXAxis(point.timestamp),
  }));

  // Custom tooltip component
  const CustomTooltip = ({
    active,
    payload,
    label,
  }: {
    active?: boolean;
    payload?: Array<{ value?: number }>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[var(--color-surface)] p-2 border border-[var(--color-border)] rounded shadow-sm">
          <p className="text-xs text-[var(--color-muted)]">{`Time: ${label}`}</p>
          <p className="text-sm font-medium">{`Stress: ${Math.round(
            payload[0].value || 0
          )}`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full h-full p-1">
      <ResponsiveContainer width={width} height={height}>
        <LineChart
          data={processedData}
          margin={{
            top: 10,
            right: 10,
            left: -25, // Negative margin to save space
            bottom: 0,
          }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke={colors.grid}
            vertical={false}
          />
          <XAxis
            dataKey="name"
            stroke={colors.text}
            tick={{ fontSize: 10 }}
            tickLine={false}
          />
          <YAxis
            domain={[0, 100]}
            stroke={colors.text}
            tick={{ fontSize: 10 }}
            tickLine={false}
            tickCount={5}
          />
          <Tooltip content={<CustomTooltip />} />

          {/* Reference areas for stress zones */}
          <ReferenceLine
            y={70}
            stroke={colors.highZone}
            strokeDasharray="3 3"
          />
          <ReferenceLine
            y={40}
            stroke={colors.mediumZone}
            strokeDasharray="3 3"
          />

          <Line
            type="monotone"
            dataKey="value"
            stroke={colors.line}
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: colors.line }}
            animationDuration={300}
          />
          <Legend />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
