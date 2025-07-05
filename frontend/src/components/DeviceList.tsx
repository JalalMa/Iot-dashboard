import React from "react";
import { Link } from "react-router-dom";
import type { Device } from "../types/device";

interface DeviceListProps {
  devices: Device[];
}

export const DeviceList: React.FC<DeviceListProps> = ({ devices }) => {
  return (
    <ul className="divide-y divide-gray-200">
      {devices.map((device) => (
        <li key={device.id} className="py-4 flex justify-between items-center">
          <div>
            <Link
              to={`/devices/${device.id}`}
              className="text-lg font-medium text-blue-600 hover:text-blue-800"
            >
              {device.name}
            </Link>
            <p className="text-sm text-gray-500">ID: {device.id}</p>
            <p className="text-sm text-gray-500">
              Registered: {new Date(device.createdAt).toLocaleDateString()}
            </p>
          </div>
          <Link
            to={`/devices/${device.id}`}
            className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-full shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
          >
            View Data
          </Link>
        </li>
      ))}
    </ul>
  );
};
