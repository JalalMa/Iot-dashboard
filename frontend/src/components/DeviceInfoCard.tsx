import React from "react";
import {
  Cpu,
  MapPin,
  Wifi,
  WifiOff,
  AlertTriangle,
  Microchip,
  Hash,
} from "lucide-react";
import type { Device, DeviceStatus } from "../types/device";

interface DeviceInfoCardProps {
  device: Device;
}

export const DeviceInfoCard: React.FC<DeviceInfoCardProps> = ({ device }) => {
  const getStatusIcon = (status: DeviceStatus) => {
    switch (status) {
      case "connected":
        return <Wifi className="w-5 h-5 text-success-500" />;
      case "disconnected":
        return <WifiOff className="w-5 h-5 text-warning-500" />;
      case "out_of_service":
        return <AlertTriangle className="w-5 h-5 text-error-500" />;
    }
  };

  const getStatusColor = (status: DeviceStatus) => {
    switch (status) {
      case "connected":
        return "bg-success-100 text-success-700 dark:bg-success-900/30 dark:text-success-300";
      case "disconnected":
        return "bg-warning-100 text-warning-700 dark:bg-warning-900/30 dark:text-warning-300";
      case "out_of_service":
        return "bg-error-100 text-error-700 dark:bg-error-900/30 dark:text-error-300";
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-soft">
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center">
          <Cpu className="w-10 h-10 text-primary-500 mr-4" />
          <div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              {device.name}
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              {device.description || "No description available"}
            </p>
          </div>
        </div>
        <div
          className={`px-3 py-1 rounded-full flex items-center ${getStatusColor(
            device.status
          )}`}
        >
          {getStatusIcon(device.status)}
          <span className="ml-2 text-sm font-medium capitalize">
            {device.status.replace("_", " ")}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex items-center">
          <Hash className="w-5 h-5 text-gray-400 mr-3" />
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Device ID
            </p>
            <p className="text-sm font-medium text-gray-900 dark:text-white">
              {device.id}
            </p>
          </div>
        </div>

        <div className="flex items-center">
          <Microchip className="w-5 h-5 text-gray-400 mr-3" />
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Type</p>
            <p className="text-sm font-medium text-gray-900 dark:text-white capitalize">
              {device.type}
            </p>
          </div>
        </div>

        {device.location && (
          <div className="flex items-center">
            <MapPin className="w-5 h-5 text-gray-400 mr-3" />
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Location
              </p>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {device.location}
              </p>
            </div>
          </div>
        )}

        {device.firmware && (
          <div className="flex items-center">
            <Cpu className="w-5 h-5 text-gray-400 mr-3" />
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Firmware
              </p>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {device.firmware}
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Last Updated
            </p>
            <p className="text-sm font-medium text-gray-900 dark:text-white">
              {new Date(device.updatedAt).toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Created At
            </p>
            <p className="text-sm font-medium text-gray-900 dark:text-white">
              {new Date(device.createdAt).toLocaleString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
