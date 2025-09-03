"use client";

import { useEffect, useState } from "react";

interface StressGaugeProps {
  value: number;
  label?: string;
}

export function StressGauge({ value, label }: StressGaugeProps) {
  const [rotation, setRotation] = useState(0);

  // Calculate stress zone
  const getStressZone = (value: number) => {
    if (value < 40) return "Low";
    if (value < 70) return "Medium";
    return "High";
  };

  // Calculate color based on stress level
  const getColor = (value: number) => {
    if (value < 40) return "var(--color-success)";
    if (value < 70) return "var(--color-warning)";
    return "var(--color-danger)";
  };

  // Calculate needle rotation (from -90° to 90° based on 0-100 value)
  useEffect(() => {
    const newRotation = -90 + (value / 100) * 180;
    setRotation(newRotation);
  }, [value]);

  const zone = getStressZone(value);
  const color = getColor(value);

  return (
    <div className="relative w-full max-w-xs mx-auto">
      <div className="text-center mb-1">
        <span className="text-sm text-[var(--color-muted)]">
          {label || "Stress Level"}
        </span>
      </div>

      <div className="relative aspect-[2/1] w-full">
        {/* Gauge background */}
        <svg viewBox="0 0 200 100" className="w-full">
          {/* Background arc */}
          <path
            d="M20 90 A 80 80 0 0 1 180 90"
            fill="none"
            stroke="var(--color-border)"
            strokeWidth="12"
            strokeLinecap="round"
          />

          {/* Low zone (green) */}
          <path
            d="M20 90 A 80 80 0 0 1 92 50"
            fill="none"
            stroke="var(--color-success)"
            strokeWidth="12"
            strokeLinecap="round"
          />

          {/* Medium zone (amber) */}
          <path
            d="M92 50 A 80 80 0 0 1 140 67"
            fill="none"
            stroke="var(--color-warning)"
            strokeWidth="12"
            strokeLinecap="round"
          />

          {/* High zone (red) */}
          <path
            d="M140 67 A 80 80 0 0 1 180 90"
            fill="none"
            stroke="var(--color-danger)"
            strokeWidth="12"
            strokeLinecap="round"
          />

          {/* Gauge center point */}
          <circle cx="100" cy="90" r="5" fill="var(--color-surface-2)" />

          {/* Gauge needle */}
          <line
            x1="100"
            y1="90"
            x2="100"
            y2="30"
            stroke={color}
            strokeWidth="3"
            strokeLinecap="round"
            style={{
              transform: `rotate(${rotation}deg)`,
              transformOrigin: "100px 90px",
              transition: "transform 200ms ease-out",
            }}
          />

          {/* Gauge value markers */}
          <text x="20" y="110" fontSize="10" fill="var(--color-muted)">
            0
          </text>
          <text x="95" y="40" fontSize="10" fill="var(--color-muted)">
            50
          </text>
          <text x="180" y="110" fontSize="10" fill="var(--color-muted)">
            100
          </text>
        </svg>
      </div>

      {/* Value and zone display */}
      <div className="flex justify-between mt-2 px-2">
        <div>
          <span className="font-semibold text-lg">{Math.round(value)}</span>
          <span className="text-xs text-[var(--color-muted)] ml-1">/100</span>
        </div>
        <div>
          <span
            className="px-2 py-1 rounded-full text-xs font-medium"
            style={{
              backgroundColor: color,
              color: value >= 70 ? "white" : "var(--color-text)",
            }}
          >
            {zone}
          </span>
        </div>
      </div>
    </div>
  );
}
