import React from "react";
import { Outlet, Link } from "react-router-dom";
import { Home, List } from "lucide-react";

export const Layout: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans antialiased">
      <header className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white p-4 shadow-xl z-10">
        <div className="container mx-auto flex justify-between items-center">
          <Link
            to="/"
            className="text-3xl font-extrabold tracking-tight flex items-center group"
          >
            <Home className="w-8 h-8 mr-2 transition-transform group-hover:scale-110" />
            IoT Dashboard
          </Link>
          <nav>
            <ul className="flex space-x-6">
              <li>
                <Link
                  to="/"
                  className="flex items-center text-lg font-medium hover:text-blue-200 transition-colors duration-200"
                >
                  <List className="w-5 h-5 mr-1" /> Devices
                </Link>
              </li>
              {/* Future navigation links could go here */}
            </ul>
          </nav>
        </div>
      </header>
      <main className="flex-grow container mx-auto p-8 mt-4 animate-fade-in">
        <Outlet />
      </main>
      <footer className="bg-gray-900 text-gray-400 p-6 text-center text-sm shadow-inner">
        <p>
          &copy; {new Date().getFullYear()} IoT Dashboard. All rights reserved.
        </p>
      </footer>
    </div>
  );
};
