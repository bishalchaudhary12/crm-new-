// Dashboard.jsx
import React, { useContext } from "react";
import DashSidebar from "@/components/dashboardComponents/DashSidebar";
import { AuthContext } from "@/context/AuthContext";
import { CheckCircle, Clock, Mail } from "lucide-react";

const Dashboard = () => {
  const { user } = useContext(AuthContext);

  const firstName = user?.name?.split(" ")[0] || "User";

  const recentActivities = [
    { text: "New lead from Nisha Patel", type: "new", time: "2 hours ago" },
    { text: "Customer contacted via email", type: "email", time: "5 hours ago" },
    { text: "Deal closed with Acme Corp", type: "deal", time: "1 day ago" },
  ];

  const activityBadge = (type) => {
    switch (type) {
      case "new":
        return <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">New</span>;
      case "email":
        return <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">Email</span>;
      case "deal":
        return <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-xs font-medium rounded-full">Deal</span>;
      default:
        return <span className="px-3 py-1 bg-gray-100 text-gray-800 text-xs font-medium rounded-full">Info</span>;
    }
  };

  const topMetrics = [
    { title: "Total Customers", value: "1,234", change: "+12%", trend: "up", color: "bg-blue-500" },
    { title: "Active Leads", value: "287", change: "+8%", trend: "up", color: "bg-green-500" },
    { title: "Conversion Rate", value: "24.5%", change: "-2.1%", trend: "down", color: "bg-red-500" },
    { title: "Revenue", value: "$45,231", change: "+18%", trend: "up", color: "bg-purple-500" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <DashSidebar />

      {/* Main Content */}
      <main className="pt-16 px-6 md:px-10 transition-all duration-300 ml-64">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Greeting Section */}
          <div className="mb-6">
            <h1 className="text-4xl font-bold text-gray-900">
              Hello, <span className="text-blue-500">{firstName}</span>!
            </h1>
            <p className="text-gray-600 mt-1">
              Here’s a quick overview of your business performance today.
            </p>
          </div>

          {/* Top Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {topMetrics.map((metric, idx) => (
              <div
                key={idx}
                className={`p-6 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1 bg-white`}
              >
                <h3 className="text-gray-600 font-medium text-sm">{metric.title}</h3>
                <p className="text-3xl font-bold text-gray-900 mt-1">{metric.value}</p>
                <p className={`text-xs mt-2 ${metric.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                  {metric.change} from last month
                </p>
              </div>
            ))}
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Activity</h2>
            <div className="space-y-4">
              {recentActivities.map((activity, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between border-b border-gray-200 pb-3 last:border-none last:pb-0"
                >
                  <div className="flex items-center gap-3">
                    {activity.type === "new" && <CheckCircle className="w-5 h-5 text-blue-500" />}
                    {activity.type === "email" && <Mail className="w-5 h-5 text-green-500" />}
                    {activity.type === "deal" && <Clock className="w-5 h-5 text-yellow-500" />}
                    <span className="text-gray-900">{activity.text}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {activityBadge(activity.type)}
                    <span className="text-gray-400 text-sm">{activity.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;