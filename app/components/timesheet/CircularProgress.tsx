import React from "react";

interface CircularProgressProps {
  progress: number;
  label?: string;
  size?: number;
}

export default function CircularProgress({
  progress,
  label,
  size = 70,
}: CircularProgressProps) {

  const radius = 40;

  const circumference = 2 * Math.PI * radius;

  const percentage = Math.min(
    100,
    Math.max(0, progress)
  );

  const offset =
    circumference -
    (percentage / 100) * circumference;

  return (
    <div
      className="relative shrink-0"
      style={{
        width: size,
        height: size,
      }}
      role="progressbar"
      aria-label="Weekly hours completed"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percentage}
    >

      <svg
        viewBox="0 0 100 100"
        className="w-full h-full -rotate-90"
      >

        {/* Background Circle */}

        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          strokeWidth="9"
          className="stroke-gray-200 dark:stroke-gray-700"
        />

        {/* Progress Circle */}

        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="
            stroke-secondary
            transition-all duration-500
          "
        />

      </svg>

      {/* Center Text */}

      <div className="
        absolute inset-0
        flex items-center justify-center
        text-xs font-semibold
      ">
        {label ?? `${percentage.toFixed(0)}%`}
      </div>

    </div>
  );
}