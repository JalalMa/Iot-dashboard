import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  Cpu,
  Search,
  Plus,
  Eye,
  Trash2,
  Wifi,
  WifiOff,
  AlertTriangle,
  X,
  Database,
} from "lucide-react";
import { deviceApi } from "../api/device";
import { StatusFilter } from "../components/StatusFilter";
import { seedConnectedDevices } from "../utils/seedDevices";
import type {
  DeviceStatus,
  DeviceType,
  CreateDeviceDto,
} from "../types/device";

export const DevicesPage: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<DeviceStatus | "all">("all");
  const [typeFilter, setTypeFilter] = useState<DeviceType | "all">("all");
  const [newDevice, setNewDevice] = useState<CreateDeviceDto>({
    name: "",
    type: "sensor",
    description: "",
    location: "",
    ipAddress: "",
    macAddress: "",
    firmware: "",
  });

  // Queries and Mutations
  const { data: devices = [], isLoading } = useQuery({
    queryKey: ["devices", searchTerm, statusFilter, typeFilter],
    queryFn: () =>
      deviceApi.getDevices({
        search: searchTerm,
        status: statusFilter === "all" ? undefined : statusFilter,
        type: typeFilter === "all" ? undefined : typeFilter,
      }),
  });

  const deleteMutation = useMutation({
    mutationFn: deviceApi.deleteDevice,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["devices"] });
    },
  });

  const createMutation = useMutation({
    mutationFn: deviceApi.createDevice,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["devices"] });
      setIsModalOpen(false);
      setNewDevice({
        name: "",
        type: "sensor",
        description: "",
        location: "",
        ipAddress: "",
        macAddress: "",
        firmware: "",
      });
    },
  });

  // Handlers
  const handleDelete = async (deviceId: string) => {
    if (window.confirm(t("devices.deleteConfirm"))) {
      await deleteMutation.mutateAsync(deviceId);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await createMutation.mutateAsync(newDevice);
  };

  const handleSeedDevices = async () => {
    try {
      await seedConnectedDevices();
      queryClient.invalidateQueries({ queryKey: ["devices"] });
    } catch (error) {
      console.error("Error seeding devices:", error);
    }
  };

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

  const filteredDevices = devices.filter((device) => {
    const matchesSearch =
      searchTerm === "" ||
      device.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      device.type.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || device.status === statusFilter;
    const matchesType = typeFilter === "all" || device.type === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Cpu className="w-8 h-8 text-primary-500" />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            {t("devices.title")}
          </h1>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={handleSeedDevices}
            className="btn btn-secondary"
            title="Create sample connected devices"
          >
            <Database className="w-5 h-5 mr-2" />
            Seed Devices
          </button>
          <button
            onClick={() => setIsModalOpen(true)}
            className="btn btn-primary"
          >
            <Plus className="w-5 h-5 mr-2" />
            {t("devices.add")}
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute start-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={t("devices.search")}
            className="input ps-10"
          />
        </div>
        <div className="flex gap-2">
          <StatusFilter value={statusFilter} onChange={setStatusFilter} />
          <select
            value={typeFilter}
            onChange={(e) =>
              setTypeFilter(e.target.value as DeviceType | "all")
            }
            className="input !px-6 !py-2 "
          >
            <option value="all">{t("devices.filter.allTypes")}</option>
            <option value="sensor">{t("devices.type.sensor")}</option>
            <option value="actuator">{t("devices.type.actuator")}</option>
            <option value="gateway">{t("devices.type.gateway")}</option>
            <option value="controller">{t("devices.type.controller")}</option>
          </select>
        </div>
      </div>

      {/* Devices Table */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-y-auto max-h-[550px]">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="text-start py-4 px-6 font-semibold text-gray-900 dark:text-gray-100 w-1/3">
                  {t("devices.table.device")}
                </th>
                <th className="text-center py-4 px-4 font-semibold text-gray-900 dark:text-gray-100 w-1/6">
                  {t("devices.table.type")}
                </th>
                <th className="text-start py-4 px-6 font-semibold text-gray-900 dark:text-gray-100 w-1/6">
                  {t("devices.table.status")}
                </th>
                <th className="text-center py-4 px-6 font-semibold text-gray-900 dark:text-gray-100 w-1/4">
                  {t("devices.table.lastPing")}
                </th>
                <th className="text-center py-4 px-4 font-semibold text-gray-900 dark:text-gray-100 w-1/12">
                  {t("devices.table.actions")}
                </th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-gray-500">
                    {t("common.loading")}
                  </td>
                </tr>
              ) : (
                filteredDevices.map((device) => (
                  <tr
                    key={device.id}
                    className="border-b border-gray-100 dark:border-turquoise-500 hover:bg-gray-50 dark:hover:bg-gray-800/50"
                  >
                    <td className="py-4 px-6">
                      <div className="flex items-center">
                        <Cpu className="w-8 h-8 text-primary-500 me-3" />
                        <div>
                          <div className="text-sm sm:text-base font-medium text-gray-900 dark:text-gray-100">
                            {device.name}
                          </div>
                          <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                            {device.location || "—"}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-200">
                        {device.type}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center">
                        {getStatusIcon(device.status)}
                        <span className="ml-2 capitalize">
                          {t(`devices.status.${device.status}`)}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-center text-gray-500 dark:text-gray-400">
                      {device.lastPing
                        ? new Date(device.lastPing).toLocaleString()
                        : "—"}
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center justify-center space-x-2">
                        <button
                          onClick={() => navigate(`/devices/${device.id}`)}
                          className="p-2 text-gray-500 hover:text-primary-500 dark:text-gray-400 dark:hover:text-primary-400 transition-colors"
                          title={t("devices.actions.view")}
                        >
                          <Eye className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => handleDelete(device.id)}
                          className="p-2 text-gray-500 hover:text-error-500 dark:text-gray-400 dark:hover:text-error-400 transition-colors"
                          title={t("devices.actions.delete")}
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Device Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            <div
              className="fixed inset-0 transition-opacity"
              onClick={() => setIsModalOpen(false)}
            >
              <div className="absolute inset-0 bg-gray-500 dark:bg-gray-900 opacity-75"></div>
            </div>

            <div className="inline-block align-bottom bg-white dark:bg-gray-800 rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">
                  {t("devices.add")}
                </h3>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="text-gray-400 hover:text-gray-500 dark:hover:text-gray-300"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    {t("devices.form.name")}
                  </label>
                  <input
                    type="text"
                    value={newDevice.name}
                    onChange={(e) =>
                      setNewDevice({ ...newDevice, name: e.target.value })
                    }
                    className="mt-1 input"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    {t("devices.form.type")}
                  </label>
                  <select
                    value={newDevice.type}
                    onChange={(e) =>
                      setNewDevice({
                        ...newDevice,
                        type: e.target.value as DeviceType,
                      })
                    }
                    className="mt-1 input"
                    required
                  >
                    <option value="sensor">{t("devices.type.sensor")}</option>
                    <option value="actuator">
                      {t("devices.type.actuator")}
                    </option>
                    <option value="gateway">{t("devices.type.gateway")}</option>
                    <option value="controller">
                      {t("devices.type.controller")}
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    {t("devices.form.description")}
                  </label>
                  <textarea
                    value={newDevice.description}
                    onChange={(e) =>
                      setNewDevice({
                        ...newDevice,
                        description: e.target.value,
                      })
                    }
                    className="mt-1 input"
                    rows={3}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    {t("devices.form.location")}
                  </label>
                  <input
                    type="text"
                    value={newDevice.location}
                    onChange={(e) =>
                      setNewDevice({ ...newDevice, location: e.target.value })
                    }
                    className="mt-1 input"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      {t("devices.form.ipAddress")}
                    </label>
                    <input
                      type="text"
                      value={newDevice.ipAddress}
                      onChange={(e) =>
                        setNewDevice({
                          ...newDevice,
                          ipAddress: e.target.value,
                        })
                      }
                      className="mt-1 input"
                      placeholder="192.168.1.1"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      {t("devices.form.macAddress")}
                    </label>
                    <input
                      type="text"
                      value={newDevice.macAddress}
                      onChange={(e) =>
                        setNewDevice({
                          ...newDevice,
                          macAddress: e.target.value,
                        })
                      }
                      className="mt-1 input"
                      placeholder="00:00:00:00:00:00"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    {t("devices.form.firmware")}
                  </label>
                  <input
                    type="text"
                    value={newDevice.firmware}
                    onChange={(e) =>
                      setNewDevice({ ...newDevice, firmware: e.target.value })
                    }
                    className="mt-1 input"
                    placeholder="v1.0.0"
                  />
                </div>

                <div className="mt-6 flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="btn btn-outline"
                  >
                    {t("common.cancel")}
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={createMutation.isPending}
                  >
                    {createMutation.isPending
                      ? t("common.saving")
                      : t("common.save")}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
