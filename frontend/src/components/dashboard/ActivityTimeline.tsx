import React from "react";
import { Activity, Circle } from "lucide-react";

interface ActivityItem {
  deviceId: string;
  deviceName: string;
  action: string;
  timestamp: string;
}

interface ActivityTimelineProps {
  activities: ActivityItem[];
}

export const ActivityTimeline: React.FC<ActivityTimelineProps> = ({
  activities,
}) => {
  const getActionColor = (action: string) => {
    switch (action) {
      case "connected":
        return "bg-success-500";
      case "disconnected":
        return "bg-warning-500";
      case "data updated":
        return "bg-primary-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-soft">
      <div className="flex items-center mb-6">
        <Activity className="w-5 h-5 text-primary-500 mr-2" />
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Recent Activity
        </h3>
      </div>
      <div className="space-y-6">
        {activities.map((activity, index) => (
          <div key={index} className="relative flex items-start">
            <div className="absolute left-0 top-2 -ml-1">
              <Circle
                className={`w-2 h-2 ${getActionColor(activity.action)}`}
                fill="currentColor"
              />
            </div>
            <div className="ml-6">
              <div className="text-sm font-medium text-gray-900 dark:text-white">
                {activity.deviceName}
              </div>
              <div className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                <span className="capitalize">{activity.action}</span>
              </div>
              <div className="mt-1 text-xs text-gray-400 dark:text-gray-500">
                {new Date(activity.timestamp).toLocaleString()}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
