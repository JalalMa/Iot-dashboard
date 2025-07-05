import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "./i18n/i18n"; // Initialize i18n

const queryClient = new QueryClient();

// Get initial language from localStorage or browser
const savedLang = localStorage.getItem("iot-dashboard-language");
if (savedLang) {
  document.documentElement.lang = savedLang;
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </QueryClientProvider>
  </React.StrictMode>
);
