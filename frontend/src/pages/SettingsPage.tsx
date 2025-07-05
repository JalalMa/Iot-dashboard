import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Moon, Sun, Globe, Bell, Palette, Layout, Check } from "lucide-react";
import { useTheme } from "../hooks/useTheme";
import { useLanguage } from "../hooks/useLanguage";
import type { Language } from "../hooks/useLanguage";

interface ColorScheme {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  accent: string;
}

const colorSchemes: ColorScheme[] = [
  {
    id: "default",
    name: "Ocean Blue",
    primary: "bg-primary-500",
    secondary: "bg-secondary-500",
    accent: "bg-turquoise-500",
  },
  {
    id: "purple",
    name: "Royal Purple",
    primary: "bg-purple-500",
    secondary: "bg-pink-500",
    accent: "bg-indigo-500",
  },
  {
    id: "green",
    name: "Forest Green",
    primary: "bg-emerald-500",
    secondary: "bg-teal-500",
    accent: "bg-lime-500",
  },
];

export const SettingsPage: React.FC = () => {
  const { t } = useTranslation();
  const { isDarkTheme: isDarkMode, setTheme } = useTheme();
  const {
    currentLanguage: language,
    setLanguage: changeLanguage,
    languages,
  } = useLanguage();

  const [selectedColorScheme, setSelectedColorScheme] =
    useState<string>("default");
  const [notificationSettings, setNotificationSettings] = useState({
    deviceStatus: true,
    alerts: true,
    updates: false,
    maintenance: true,
  });
  const [displaySettings, setDisplaySettings] = useState({
    compactView: false,
    showStatistics: true,
    enableAnimations: true,
    showTips: true,
  });

  const handleNotificationChange = (
    setting: keyof typeof notificationSettings
  ) => {
    setNotificationSettings((prev) => ({
      ...prev,
      [setting]: !prev[setting],
    }));
  };

  const handleDisplayChange = (setting: keyof typeof displaySettings) => {
    setDisplaySettings((prev) => ({
      ...prev,
      [setting]: !prev[setting],
    }));
  };

  const toggleTheme = () => {
    setTheme(isDarkMode ? "light" : "dark");
  };

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newLanguage = e.target.value as Language;
    if (languages.includes(newLanguage)) {
      changeLanguage(newLanguage);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          {t("settings.title")}
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Theme Settings */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center space-x-3 mb-6">
            <Palette className="w-6 h-6 text-primary-500" />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              {t("settings.appearance")}
            </h2>
          </div>

          {/* Dark Mode Toggle */}
          <div className="mb-6">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="flex items-center space-x-3">
                {isDarkMode ? (
                  <Moon className="w-5 h-5 text-gray-400" />
                ) : (
                  <Sun className="w-5 h-5 text-amber-500" />
                )}
                <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                  {t("settings.darkMode")}
                </span>
              </span>
              <button
                onClick={toggleTheme}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 focus:outline-none ${
                  isDarkMode ? "bg-primary-500" : "bg-gray-200"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300 ${
                    isDarkMode ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </label>
          </div>

          {/* Color Schemes */}
          <div className="space-y-4">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-200">
              {t("settings.colorScheme")}
            </label>
            <div className="grid grid-cols-1 gap-4">
              {colorSchemes.map((scheme) => (
                <button
                  key={scheme.id}
                  onClick={() => setSelectedColorScheme(scheme.id)}
                  className={`relative flex items-center space-x-3 p-4 rounded-lg border-2 transition-all ${
                    selectedColorScheme === scheme.id
                      ? "border-primary-500 bg-primary-50 dark:bg-primary-900/10"
                      : "border-gray-200 dark:border-gray-700"
                  }`}
                >
                  <div className="flex space-x-2">
                    <div className={`w-6 h-6 rounded-full ${scheme.primary}`} />
                    <div
                      className={`w-6 h-6 rounded-full ${scheme.secondary}`}
                    />
                    <div className={`w-6 h-6 rounded-full ${scheme.accent}`} />
                  </div>
                  <span className="flex-1 text-sm font-medium text-gray-900 dark:text-white">
                    {scheme.name}
                  </span>
                  {selectedColorScheme === scheme.id && (
                    <Check className="w-5 h-5 text-primary-500" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Language and Region */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center space-x-3 mb-6">
            <Globe className="w-6 h-6 text-primary-500" />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              {t("settings.languageAndRegion")}
            </h2>
          </div>

          <div className="space-y-4">
            <div>
              <label
                htmlFor="language"
                className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2"
              >
                {t("settings.language")}
              </label>
              <select
                id="language"
                value={language}
                onChange={handleLanguageChange}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
              >
                {languages.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang === "en" ? "English" : "Français"}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center space-x-3 mb-6">
            <Bell className="w-6 h-6 text-primary-500" />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              {t("settings.notifications.title")}
            </h2>
          </div>

          <div className="space-y-4">
            {Object.entries(notificationSettings).map(([key, value]) => (
              <label
                key={key}
                className="flex items-center justify-between cursor-pointer"
              >
                <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                  {t(`settings.notifications.${key}`)}
                </span>
                <button
                  onClick={() =>
                    handleNotificationChange(
                      key as keyof typeof notificationSettings
                    )
                  }
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 focus:outline-none ${
                    value ? "bg-primary-500" : "bg-gray-200 dark:bg-gray-700"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300 ${
                      value ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </label>
            ))}
          </div>
        </div>

        {/* Display Settings */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center space-x-3 mb-6">
            <Layout className="w-6 h-6 text-primary-500" />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              {t("settings.display.title")}
            </h2>
          </div>

          <div className="space-y-4">
            {Object.entries(displaySettings).map(([key, value]) => (
              <label
                key={key}
                className="flex items-center justify-between cursor-pointer"
              >
                <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                  {t(`settings.display.${key}`)}
                </span>
                <button
                  onClick={() =>
                    handleDisplayChange(key as keyof typeof displaySettings)
                  }
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 focus:outline-none ${
                    value ? "bg-primary-500" : "bg-gray-200 dark:bg-gray-700"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300 ${
                      value ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
