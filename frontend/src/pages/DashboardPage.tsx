import React, { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Cpu, Wifi, Thermometer, Droplets, BarChart3 } from "lucide-react";
import { deviceApi } from "../api/device";
import { StatCard } from "../components/dashboard/StatCard";
import { DistributionChart } from "../components/dashboard/DistributionChart";
import { ActivityTimeline } from "../components/dashboard/ActivityTimeline";
import { generateDashboardStats } from "../utils/dashboardData";
import { DeviceMetricChart } from "../components/DeviceMetricChart";

export const DashboardPage: React.FC = () => {
  const { data: devices = [], isLoading } = useQuery({
    queryKey: ["devices"],
    queryFn: () => deviceApi.getDevices(),
  });

  const stats = useMemo(() => generateDashboardStats(devices), [devices]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-gray-500 dark:text-gray-400">Loading...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-3">
        <BarChart3 className="w-8 h-8 text-primary-500" />
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Dashboard
        </h1>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Devices"
          value={stats.totalDevices}
          icon={Cpu}
          color="primary"
        />
        <StatCard
          title="Active Devices"
          value={stats.activeDevices}
          icon={Wifi}
          color="success"
          trend={{
            value: Math.round((stats.activeDevices / stats.totalDevices) * 100),
            isPositive: true,
          }}
        />
        <StatCard
          title="Average Temperature"
          value={`${stats.averageTemperature}°C`}
          icon={Thermometer}
          color="warning"
        />
        <StatCard
          title="Average Humidity"
          value={`${stats.averageHumidity}%`}
          icon={Droplets}
          color="primary"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DistributionChart
          data={stats.devicesPerType}
          title="Devices by Type"
        />
        <DistributionChart
          data={stats.devicesPerStatus}
          title="Devices by Status"
        />
      </div>

      {/* Historical Data */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-soft">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Temperature History
          </h3>
          <DeviceMetricChart
            data={stats.temperatureHistory}
            color="#f59e0b"
            unit="°C"
          />
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-soft">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Humidity History
          </h3>
          <DeviceMetricChart
            data={stats.humidityHistory}
            color="#0ea5e9"
            unit="%"
          />
        </div>
      </div>

      {/* Activity Timeline */}
      <div className="grid grid-cols-1 gap-6">
        <ActivityTimeline activities={stats.recentActivity} />
      </div>
    </div>
  );
};
