// DashboardLayout.jsx
import React from "react";
import DashboardLayout from "@/layouts/DashboardLayout";

const DashboardLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Sidebar */}
      <DashSidebar />

      {/* Main Content */}
      <main className="flex-1 pt-16 px-6 md:px-10 transition-all duration-300 ml-64">
        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;