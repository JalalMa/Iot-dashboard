import React, { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deviceApi } from "../api/device";
import type { CreateTimeSeriesDataDto } from "../types/device";

interface AddDataProps {
  deviceId: string;
  onSuccess?: () => void;
}

export const AddData: React.FC<AddDataProps> = ({ deviceId, onSuccess }) => {
  const [value, setValue] = useState<string>("");
  const [timestamp, setTimestamp] = useState<string>(
    new Date().toISOString().split("T")[0]
  );
  const queryClient = useQueryClient();

  const addDataMutation = useMutation({
    mutationFn: (newData: CreateTimeSeriesDataDto) =>
      deviceApi.addTimeSeriesData(deviceId, newData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["deviceData", deviceId] });
      setValue("");
      onSuccess?.();
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim()) {
      addDataMutation.mutate({
        value: parseFloat(value),
        timestamp,
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label
          htmlFor="dataValue"
          className="block text-sm font-medium text-gray-700"
        >
          Value
        </label>
        <input
          type="number"
          id="dataValue"
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="e.g., 25.5"
          step="0.1"
          required
        />
      </div>
      <div>
        <label
          htmlFor="dataTimestamp"
          className="block text-sm font-medium text-gray-700"
        >
          Timestamp
        </label>
        <input
          type="date"
          id="dataTimestamp"
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
          value={timestamp}
          onChange={(e) => setTimestamp(e.target.value)}
          required
        />
      </div>
      <button
        type="submit"
        className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        disabled={addDataMutation.isPending}
      >
        {addDataMutation.isPending ? "Adding..." : "Add Data"}
      </button>
      {addDataMutation.isError && (
        <p className="text-red-500 text-sm mt-2">
          Error: {addDataMutation.error?.message}
        </p>
      )}
    </form>
  );
};
