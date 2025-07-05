import React, { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deviceApi } from "../api/device";
import type { CreateDeviceDto } from "../types/device";
import type { DeviceType } from "../types/device";

interface AddDeviceProps {
  onSuccess?: () => void;
}

export const AddDevice: React.FC<AddDeviceProps> = ({ onSuccess }) => {
  const [deviceName, setDeviceName] = useState("");
  const [deviceType, setDeviceType] = useState<DeviceType>("sensor");
  const queryClient = useQueryClient();

  const addDeviceMutation = useMutation({
    mutationFn: (newDevice: CreateDeviceDto) =>
      deviceApi.createDevice(newDevice),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["devices"] });
      setDeviceName("");
      onSuccess?.();
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (deviceName.trim()) {
      addDeviceMutation.mutate({ name: deviceName, type: deviceType });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label
          htmlFor="deviceName"
          className="block text-sm font-medium text-gray-700"
        >
          Device Name
        </label>
        <input
          type="text"
          id="deviceName"
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
          value={deviceName}
          onChange={(e) => setDeviceName(e.target.value)}
          placeholder="e.g., Temperature Sensor 01"
          required
        />
      </div>
      <div>
        <label
          htmlFor="deviceType"
          className="block text-sm font-medium text-gray-700"
        >
          Device Type
        </label>
        <select
          id="deviceType"
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
          value={deviceType}
          onChange={(e) => setDeviceType(e.target.value as DeviceType)}
          required
        >
          <option value="sensor">Sensor</option>
          <option value="actuator">Actuator</option>
          <option value="gateway">Gateway</option>
          <option value="controller">Controller</option>
        </select>
      </div>
      <button
        type="submit"
        className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        disabled={addDeviceMutation.isPending}
      >
        {addDeviceMutation.isPending ? "Adding..." : "Add Device"}
      </button>
      {addDeviceMutation.isError && (
        <p className="text-red-500 text-sm mt-2">
          Error: {addDeviceMutation.error?.message}
        </p>
      )}
    </form>
  );
};
