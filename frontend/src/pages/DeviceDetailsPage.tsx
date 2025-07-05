import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";
import { deviceApi } from "../api/device";
import { DeviceInfoCard } from "../components/DeviceInfoCard";
import { DeviceMetricCard } from "../components/DeviceMetricCard";
import { DeviceMetricChart } from "../components/DeviceMetricChart";
import {
  generateFakeMetrics,
  generateHistoricalData,
} from "../utils/deviceMetrics";
import type { DeviceMetric } from "../utils/deviceMetrics";

export const DeviceDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [selectedMetric, setSelectedMetric] = useState<DeviceMetric | null>(
    null
  );
  const [metrics, setMetrics] = useState<DeviceMetric[]>([]);

  const { data: device, isLoading } = useQuery({
    queryKey: ["device", id],
    queryFn: async () => {
      const devices = await deviceApi.getDevices();
      return devices.find((d) => d.id === id);
    },
    enabled: !!id,
  });

  useEffect(() => {
    if (device) {
      const newMetrics = generateFakeMetrics(device.type);
      setMetrics(newMetrics);
      setSelectedMetric(newMetrics[0]);
    }
  }, [device]);

  if (isLoading || !device) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-gray-500 dark:text-gray-400">Loading...</div>
      </div>
    );
  }

  const historicalData = selectedMetric
    ? generateHistoricalData(selectedMetric)
    : [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <button
          onClick={() => navigate("/devices")}
          className="p-2 text-gray-500 hover:text-primary-500 dark:text-gray-400 dark:hover:text-primary-400 transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          {device.name}
        </h1>
      </div>

      {/* Device Info */}
      <div className="grid grid-cols-1 gap-6">
        <DeviceInfoCard device={device} />
      </div>

      {/* Metrics */}
      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          Current Readings
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {metrics.map((metric) => (
            <button
              key={metric.id}
              className={`transition-transform hover:scale-105 focus:outline-none ${
                selectedMetric?.id === metric.id
                  ? "ring-2 ring-primary-500 ring-opacity-50 rounded-xl"
                  : ""
              }`}
              onClick={() => setSelectedMetric(metric)}
            >
              <DeviceMetricCard {...metric} />
            </button>
          ))}
        </div>
      </div>

      {/* Historical Data */}
      {selectedMetric && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Historical Data
            </h2>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Last 24 hours
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-soft">
            <DeviceMetricChart
              data={historicalData}
              color={selectedMetric.color}
              unit={selectedMetric.unit}
            />
          </div>
        </div>
      )}
    </div>
  );
};
