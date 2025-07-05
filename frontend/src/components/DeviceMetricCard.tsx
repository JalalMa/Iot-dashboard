import React from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import { ArrowUp, ArrowDown } from "lucide-react";

interface DeviceMetricCardProps {
  title: string;
  value: number;
  unit: string;
  min: number;
  max: number;
  trend?: {
    value: number;
    isIncrease: boolean;
  };
  color?: string;
}

export const DeviceMetricCard: React.FC<DeviceMetricCardProps> = ({
  title,
  value,
  unit,
  min,
  max,
  trend,
  color = "#0ea5e9",
}) => {
  const percentage = ((value - min) / (max - min)) * 100;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-soft">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium">
            {title}
          </h3>
          <div className="flex items-baseline mt-1">
            <p className="text-2xl font-semibold text-gray-900 dark:text-white">
              {value.toFixed(1)}
            </p>
            <span className="ml-1 text-gray-500 dark:text-gray-400">
              {unit}
            </span>
          </div>
        </div>
        {trend && (
          <div
            className={`flex items-center ${
              trend.isIncrease ? "text-success-500" : "text-error-500"
            }`}
          >
            {trend.isIncrease ? (
              <ArrowUp className="w-4 h-4" />
            ) : (
              <ArrowDown className="w-4 h-4" />
            )}
            <span className="text-sm font-medium ml-1">
              {trend.value.toFixed(1)}%
            </span>
          </div>
        )}
      </div>
      <div className="w-24 h-24 mx-auto">
        <CircularProgressbar
          value={percentage}
          text={`${value.toFixed(1)}${unit}`}
          styles={buildStyles({
            rotation: 0.25,
            strokeLinecap: "round",
            textSize: "16px",
            pathTransitionDuration: 0.5,
            pathColor: color,
            textColor: color,
            trailColor: "#e5e7eb",
          })}
        />
      </div>
      <div className="flex justify-between mt-4 text-xs text-gray-500 dark:text-gray-400">
        <span>
          {min}
          {unit}
        </span>
        <span>
          {max}
          {unit}
        </span>
      </div>
    </div>
  );
};
