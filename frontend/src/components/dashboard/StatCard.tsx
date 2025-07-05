import React from "react";
import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  color?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon: Icon,
  trend,
  color = "primary",
}) => {
  const colorClasses = {
    primary:
      "bg-primary-50 text-primary-500 dark:bg-primary-900/30 dark:text-primary-300",
    success:
      "bg-success-50 text-success-500 dark:bg-success-900/30 dark:text-success-300",
    warning:
      "bg-warning-50 text-warning-500 dark:bg-warning-900/30 dark:text-warning-300",
    error:
      "bg-error-50 text-error-500 dark:bg-error-900/30 dark:text-error-300",
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-soft">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <div
            className={`p-3 rounded-lg ${
              colorClasses[color as keyof typeof colorClasses]
            }`}
          >
            <Icon className="w-6 h-6" />
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
              {title}
            </p>
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mt-1">
              {value}
            </h3>
          </div>
        </div>
        {trend && (
          <div
            className={`flex items-center ${
              trend.isPositive
                ? "text-success-500 dark:text-success-400"
                : "text-error-500 dark:text-error-400"
            }`}
          >
            <svg
              className={`w-4 h-4 ${
                trend.isPositive ? "rotate-0" : "rotate-180"
              }`}
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M5.293 7.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 11-2 0V5.414L6.707 7.707a1 1 0 01-1.414 0z"
                clipRule="evenodd"
              />
            </svg>
            <span className="ml-1 text-sm font-medium">{trend.value}%</span>
          </div>
        )}
      </div>
    </div>
  );
};
