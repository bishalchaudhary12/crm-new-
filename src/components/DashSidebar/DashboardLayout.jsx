// DashboardLayout.jsx
import React, { useState } from "react";
import DashSidebar from "@/components/dashboardComponents/DashSidebar";

const DashboardLayout = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Sidebar */}
      <DashSidebar collapsed={collapsed} setCollapsed={setCollapsed} />

      {/* Main Content */}
      <main
        className={`flex-1 pt-16 px-6 md:px-10 transition-all duration-300 ${
          collapsed ? "ml-20" : "ml-64"
        }`}
      >
        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;
