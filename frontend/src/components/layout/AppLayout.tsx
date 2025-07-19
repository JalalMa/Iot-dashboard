import React from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import {
  Home,
  List,
  Settings,
  Sun,
  Moon,
  Globe2,
  Menu,
  Laptop,
  File,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { useTheme } from "../../hooks/useTheme";
import { useLanguage } from "../../hooks/useLanguage";
import { CSSTransition } from "react-transition-group";

const user = {
  name: "Jane Djo",
  initials: "JD",
  email: "jane.djo@example.com",
};

export const AppLayout: React.FC = () => {
  const location = useLocation();
  const { t } = useTranslation();
  const { setTheme, isDarkTheme } = useTheme();
  const { setLanguage } = useLanguage();
  const [sideOpen, setSideOpen] = React.useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = React.useState(false);
  const [langMenuOpen, setLangMenuOpen] = React.useState(false);
  const sideNavRef = React.useRef(null);
  const overlayRef = React.useRef(null);

  // Close side nav on route change (mobile)
  React.useEffect(() => {
    setSideOpen(false);
  }, [location.pathname]);

  const navLinks = [
    {
      to: "/dashboard",
      label: t("navigation.dashboard"),
      icon: <Home className="w-5 h-5" />,
    },
    {
      to: "/devices",
      label: t("navigation.devices"),
      icon: <List className="w-5 h-5" />,
    },
    {
      to: "/documents",
      label: t("navigation.documents"),
      icon: <File className="w-5 h-5" />,
    },
  ];

  const themeOptions = [
    {
      value: "light",
      label: t("theme.light"),
      icon: <Sun className="w-4 h-4" />,
    },
    {
      value: "dark",
      label: t("theme.dark"),
      icon: <Moon className="w-4 h-4" />,
    },
    {
      value: "system",
      label: t("theme.system"),
      icon: <Laptop className="w-4 h-4" />,
    },
  ];

  const languageOptions = [
    { value: "en", label: t("language.en"), flag: "🇬🇧" },
    { value: "fr", label: t("language.fr"), flag: "🇫🇷" },
  ];

  const getPageTitle = () => {
    if (location.pathname === "/dashboard") return t("navigation.dashboard");
    if (location.pathname === "/devices") return t("navigation.devices");
    if (location.pathname.startsWith("/devices/"))
      return t("navigation.deviceDetails");
    if (location.pathname === "/documents") return t("navigation.documents");
    if (location.pathname === "/settings") return t("navigation.settings");

    return "";
  };

  // Close menus when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest("[data-theme-menu]")) {
        setThemeMenuOpen(false);
      }
      if (!target.closest("[data-lang-menu]")) {
        setLangMenuOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const SideNavContent = () => (
    <>
      <div className="flex items-center justify-center h-32 px-6 font-bold text-xl tracking-tight text-blue-700 dark:text-blue-300 border-b border-gray-100 dark:border-gray-800">
        {/* <span className="mr-2 text-2xl">🌐</span> IoT Dashboard */}
        <img
          src="/IogoIotDevices2.jpeg"
          alt="logo"
          className="w-28 h-28 rounded-full"
        />
      </div>
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navLinks.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={`flex items-center px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
              location.pathname.startsWith(link.to)
                ? "bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-200"
                : "text-gray-700 dark:text-gray-300 hover:bg-warning-500 dark:hover:bg-turquoise-500"
            }`}
          >
            {link.icon}
            <span className="ml-3">{link.label}</span>
          </Link>
        ))}
      </nav>
      <div className="mt-auto px-4 pb-6">
        <Link
          to="/settings"
          className="flex items-center px-4 py-2 mb-4 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-warning-500 dark:hover:bg-turquoise-500"
        >
          <Settings className="w-5 h-5 me-2" /> {t("navigation.settings")}
        </Link>
      </div>
    </>
  );

  return (
    <div className="flex h-screen font-sans">
      {/* Desktop SideNav - always visible on lg+ */}
      <aside className="hidden lg:flex lg:flex-col w-64 bg-white dark:bg-gray-950 border-r border-gray-200 dark:border-gray-800">
        <SideNavContent />
      </aside>

      {/* Mobile SideNav with CSSTransition */}
      <CSSTransition
        in={sideOpen}
        nodeRef={sideNavRef}
        timeout={300}
        classNames="side-nav"
        unmountOnExit
      >
        <aside
          ref={sideNavRef}
          className="fixed z-30 top-0 left-0 h-full w-64 bg-white dark:bg-gray-950 border-r border-gray-200 dark:border-gray-800 shadow-lg lg:hidden transform transition-transform duration-500 ease-in-out"
        >
          <SideNavContent />
        </aside>
      </CSSTransition>

      {/* Overlay with CSSTransition */}
      <CSSTransition
        in={sideOpen}
        nodeRef={overlayRef}
        timeout={300}
        classNames="overlay"
        unmountOnExit
      >
        <div
          ref={overlayRef}
          className="fixed inset-0 z-20 bg-black/30 backdrop-blur-sm lg:hidden transition-all duration-500 ease-in-out"
          onClick={() => setSideOpen(false)}
        />
      </CSSTransition>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 bg-gray-50 dark:bg-gray-900">
        {/* Top Nav */}
        <header className="flex items-center h-16 px-4 bg-white dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800 shadow-sm">
          <div className="flex items-center justify-between w-full">
            {/* Left Section: Burger Menu and User Info */}
            <div className="flex items-center space-x-4">
              <button
                className="block lg:hidden p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                onClick={() => setSideOpen((v) => !v)}
                aria-label="Open side menu"
              >
                <Menu className="w-6 h-6 text-gray-700 dark:text-gray-300" />
              </button>

              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-400 shadow flex items-center justify-center text-white font-extrabold text-lg uppercase border-2 border-white dark:border-gray-900">
                  {user.initials}
                </div>
                <span className="ml-3 font-semibold text-gray-900 dark:text-gray-100 text-base hidden md:inline-block tracking-wide">
                  {user.name}
                </span>
              </div>
            </div>

            {/* Center Section: Page Title */}
            <div className="absolute start-1/2 lg:start-[65%] xl:start-[55%] transform -translate-x-1/2">
              <h1 className="text-sm sm:text-xl font-semibold text-gray-900 dark:text-gray-100">
                {getPageTitle()}
              </h1>
            </div>

            {/* Right Section: Theme and Language Controls */}
            <div className="flex items-center space-x-2">
              {/* Theme Selector */}
              <div className="relative" data-theme-menu>
                <button
                  onClick={() => {
                    setThemeMenuOpen(!themeMenuOpen);
                    setLangMenuOpen(false);
                  }}
                  className="p-2 rounded-full hover:bg-warning-500 dark:hover:bg-turquoise-500 transition-colors"
                  aria-label="Toggle theme"
                >
                  {isDarkTheme ? (
                    <Moon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                  ) : (
                    <Sun className="w-5 h-5 text-yellow-500" />
                  )}
                </button>
                {themeMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 py-2 bg-white dark:bg-gray-900 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 animate-fade-in z-50">
                    {themeOptions.map((option) => (
                      <button
                        key={option.value}
                        onClick={() => {
                          setTheme(option.value as "light" | "dark" | "system");
                          setThemeMenuOpen(false);
                        }}
                        className="w-full px-4 py-2 text-left flex items-center space-x-2 hover:bg-warning-500 dark:hover:bg-turquoise-500"
                      >
                        {option.icon}
                        <span>{option.label}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
              {/* Language Switcher */}
              <div className="relative" data-lang-menu>
                <button
                  onClick={() => {
                    setLangMenuOpen(!langMenuOpen);
                    setThemeMenuOpen(false);
                  }}
                  className="p-2 rounded-full hover:bg-warning-500 dark:hover:bg-turquoise-500 transition-colors"
                  aria-label="Switch language"
                >
                  <Globe2 className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                </button>
                {langMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 py-2 bg-white dark:bg-gray-900 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 animate-fade-in z-50">
                    {languageOptions.map((option) => (
                      <button
                        key={option.value}
                        onClick={() => {
                          setLanguage(option.value as "en" | "fr");
                          setLangMenuOpen(false);
                        }}
                        className="w-full px-4 py-2 text-left flex items-center space-x-3 hover:bg-warning-500 dark:hover:bg-turquoise-500"
                      >
                        <span className="text-xl">{option.flag}</span>
                        <span>{option.label}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>
        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
