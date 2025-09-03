"use client";

import { useEffect, useState } from "react";

interface StressGaugeProps {
  value: number;
  label?: string;
}

export function StressGauge({ value, label }: StressGaugeProps) {
  const [rotation, setRotation] = useState(-90); // Start at leftmost position
  const [displayValue, setDisplayValue] = useState(0);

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

  // Calculate needle rotation with better easing and value animation
  useEffect(() => {
    const clampedValue = Math.max(0, Math.min(100, value));
    const newRotation = -90 + (clampedValue / 100) * 180; // -90° to +90° (180° total)

    // Animate the rotation
    setRotation(newRotation);

    // Animate the display value separately for smooth counting
    const startValue = displayValue;
    const difference = clampedValue - startValue;
    const duration = 300;
    const startTime = Date.now();

    const animateValue = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // Ease-out cubic

      setDisplayValue(startValue + difference * eased);

      if (progress < 1) {
        requestAnimationFrame(animateValue);
      } else {
        setDisplayValue(clampedValue);
      }
    };

    requestAnimationFrame(animateValue);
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
          {/* Background arc - full semicircle */}
          <path
            d="M20 90 A 80 80 0 0 1 180 90"
            fill="none"
            stroke="var(--color-border)"
            strokeWidth="8"
            strokeLinecap="round"
            opacity="0.3"
          />

          {/* Low zone (green) - 0 to 40% of 180 degrees = 72 degrees */}
          <path
            d="M20 90 A 80 80 0 0 1 114.4 33.6"
            fill="none"
            stroke="var(--color-success)"
            strokeWidth="8"
            strokeLinecap="round"
          />

          {/* Medium zone (amber) - 40% to 70% of 180 degrees = 54 degrees */}
          <path
            d="M114.4 33.6 A 80 80 0 0 1 156.4 56.8"
            fill="none"
            stroke="var(--color-warning)"
            strokeWidth="8"
            strokeLinecap="round"
          />

          {/* High zone (red) - 70% to 100% of 180 degrees = 54 degrees */}
          <path
            d="M156.4 56.8 A 80 80 0 0 1 180 90"
            fill="none"
            stroke="var(--color-danger)"
            strokeWidth="8"
            strokeLinecap="round"
          />

          {/* Gauge center point */}
          <circle
            cx="100"
            cy="90"
            r="6"
            fill="var(--color-surface)"
            stroke="var(--color-border)"
            strokeWidth="2"
          />

          {/* Gauge needle */}
          <line
            x1="100"
            y1="90"
            x2="100"
            y2="25"
            stroke={color}
            strokeWidth="4"
            strokeLinecap="round"
            style={{
              transform: `rotate(${rotation}deg)`,
              transformOrigin: "100px 90px",
              transition: "transform 300ms cubic-bezier(0.4, 0, 0.2, 1)",
            }}
          />

          {/* Needle center dot */}
          <circle cx="100" cy="90" r="3" fill={color} />

          {/* Gauge value markers */}
          <text
            x="20"
            y="105"
            fontSize="10"
            fill="var(--color-muted)"
            textAnchor="start"
            fontWeight="500"
          >
            0
          </text>
          <text
            x="100"
            y="20"
            fontSize="10"
            fill="var(--color-muted)"
            textAnchor="middle"
            fontWeight="500"
          >
            50
          </text>
          <text
            x="180"
            y="105"
            fontSize="10"
            fill="var(--color-muted)"
            textAnchor="end"
            fontWeight="500"
          >
            100
          </text>

          {/* Zone boundary markers */}
          <text
            x="114"
            y="22"
            fontSize="8"
            fill="var(--color-success)"
            textAnchor="middle"
            fontWeight="600"
          >
            40
          </text>
          <text
            x="156"
            y="45"
            fontSize="8"
            fill="var(--color-warning)"
            textAnchor="middle"
            fontWeight="600"
          >
            70
          </text>

          {/* Tick marks for better readability */}
          <g stroke="var(--color-muted)" strokeWidth="1" opacity="0.5">
            {/* 0% tick */}
            <line x1="20" y1="90" x2="25" y2="87" />
            {/* 25% tick */}
            <line x1="56.5" y1="44" x2="60" y2="47" />
            {/* 50% tick */}
            <line x1="100" y1="10" x2="100" y2="15" />
            {/* 75% tick */}
            <line x1="143.5" y1="44" x2="140" y2="47" />
            {/* 100% tick */}
            <line x1="180" y1="90" x2="175" y2="87" />
          </g>
        </svg>
      </div>

      {/* Value and zone display */}
      <div className="flex justify-between items-center mt-3 px-2">
        <div className="text-left">
          <div className="flex items-baseline gap-1">
            <span className="font-bold text-2xl">
              {Math.round(displayValue)}
            </span>
            <span className="text-sm text-[var(--color-muted)] font-medium">
              /100
            </span>
          </div>
          <span className="text-xs text-[var(--color-muted)]">
            Stress Index
          </span>
        </div>
        <div className="text-right">
          <span
            className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-semibold border"
            style={{
              backgroundColor: value >= 70 ? color : "transparent",
              borderColor: color,
              color: value >= 70 ? "white" : color,
            }}
          >
            {zone}
          </span>
          <div className="text-xs text-[var(--color-muted)] mt-1">
            {value < 40 ? "Relaxed" : value < 70 ? "Moderate" : "Elevated"}
          </div>
        </div>
      </div>
    </div>
  );
}
