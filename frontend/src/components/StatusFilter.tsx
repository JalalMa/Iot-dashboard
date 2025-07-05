import React, { useState, useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Wifi, WifiOff, AlertTriangle, ChevronDown } from "lucide-react";
import type { DeviceStatus } from "../types/device";

interface StatusFilterProps {
  value: DeviceStatus | "all";
  onChange: (value: DeviceStatus | "all") => void;
}

export const StatusFilter: React.FC<StatusFilterProps> = ({
  value,
  onChange,
}) => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getStatusIcon = (status: DeviceStatus | "all") => {
    switch (status) {
      case "connected":
        return <Wifi className="w-4 h-4 text-success-500" />;
      case "disconnected":
        return <WifiOff className="w-4 h-4 text-warning-500" />;
      case "out_of_service":
        return <AlertTriangle className="w-4 h-4 text-error-500" />;
      default:
        return null;
    }
  };

  const getStatusLabel = (status: DeviceStatus | "all") => {
    switch (status) {
      case "all":
        return t("devices.filter.allStatuses");
      case "connected":
        return t("devices.status.connected");
      case "disconnected":
        return t("devices.status.disconnected");
      case "out_of_service":
        return t("devices.status.outOfService");
    }
  };

  const options: (DeviceStatus | "all")[] = [
    "all",
    "connected",
    "disconnected",
    "out_of_service",
  ];

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="input !px-3 !py-2 flex items-center justify-between min-w-[180px]"
      >
        <div className="flex items-center space-x-2">
          {getStatusIcon(value)}
          <span>{getStatusLabel(value)}</span>
        </div>
        <ChevronDown
          className={`w-4 h-4 transition-transform ${
            isOpen ? "transform rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="absolute z-10 w-full mt-1 bg-white dark:bg-gray-800 rounded-md shadow-lg border border-gray-200 dark:border-gray-700">
          {options.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => {
                onChange(option);
                setIsOpen(false);
              }}
              className={`w-full px-3 py-2 text-left flex items-center space-x-2 hover:bg-gray-100 dark:hover:bg-gray-700 ${
                value === option ? "bg-gray-50 dark:bg-gray-700" : ""
              }`}
            >
              {getStatusIcon(option)}
              <span>{getStatusLabel(option)}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
