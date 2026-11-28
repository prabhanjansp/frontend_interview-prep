// App.jsx or Layout.jsx
import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";

const Layout = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-bg-100">
      <Header />
      <div className="flex">
        <Sidebar />
        {/* Main Content - Automatically adjusts */}
        <main className="flex-1 min-h-screen">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
