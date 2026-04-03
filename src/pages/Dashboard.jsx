/** @format */

import DashboardNavbar from "../components/dashboardComponents/DashboardNavbar";
import DashSidebar from "../components/dashboardComponents/DashSidebar";

export default function Dashboard() {
  return (
    <div className="flex-1 p-4">
      <DashboardNavbar />
      <div className="flex h-screen w-full">
        <DashSidebar />
      </div>
    </div>
  );
}
