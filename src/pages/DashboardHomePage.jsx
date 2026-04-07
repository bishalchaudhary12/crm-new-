// HomePage.jsx
import React from "react";
import { Plus, BarChart2, FileText, Bell, CheckCircle, Clock, XCircle } from "lucide-react";

// Dummy Data
const topMetrics = [
  { title: "Total Leads", value: 120, color: "bg-blue-500" },
  { title: "Active Projects", value: 8, color: "bg-green-500" },
  { title: "Open Tasks", value: 15, color: "bg-yellow-500" },
  { title: "Revenue This Month", value: "$12,500", color: "bg-purple-500" },
];

const leads = [
  { name: "Aman shah", contact: "aman@example.com", status: "Pending", nextFollowUp: "2026-04-05" },
  { name: "Amit Kumar", contact: "amit@example.com", status: "Contacted", nextFollowUp: "2026-04-03" },
  { name: "Ajit Singh", contact: "ajit@example.com", status: "Won", nextFollowUp: "N/A" },
  { name: "Nisha Patel", contact: "nisha@example.com", status: "Lost", nextFollowUp: "N/A" },
];

const recentActivities = [
  { activity: "Lead Aman shah added", type: "success", time: "2 hours ago" },
  { activity: "Task 'Website Update' completed", type: "success", time: "Yesterday" },
  { activity: "Revenue report generated", type: "pending", time: "3 days ago" },
];

const HomePage = ({ userName = "Bishal" }) => {
  const firstName = userName.split(" ")[0];

  const statusBadge = (status) => {
    switch (status.toLowerCase()) {
      case "won":
        return <span className="text-green-600 font-semibold">Won</span>;
      case "lost":
        return <span className="text-red-600 font-semibold">Lost</span>;
      case "contacted":
        return <span className="text-blue-600 font-semibold">Contacted</span>;
      case "pending":
      default:
        return <span className="text-yellow-600 font-semibold">Pending</span>;
    }
  };

  const activityIcon = (type) => {
    switch (type) {
      case "success":
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case "error":
        return <XCircle className="w-5 h-5 text-red-500" />;
      case "pending":
      default:
        return <Clock className="w-5 h-5 text-yellow-500" />;
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Welcome & Notifications */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">
          Welcome back, <span className="text-blue-500">{firstName}</span>!
        </h1>
        <div className="relative cursor-pointer">
          <Bell className="w-6 h-6 text-gray-600 hover:text-blue-500 transition" />
          <span className="absolute -top-1 -right-1 bg-red-500 w-3 h-3 rounded-full animate-pulse"></span>
        </div>
      </div>

      {/* Top Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {topMetrics.map((metric, idx) => (
          <div
            key={idx}
            className={`flex flex-col p-5 rounded-lg shadow-lg ${metric.color} text-white hover:scale-105 transition`}
          >
            <span className="text-sm opacity-80">{metric.title}</span>
            <span className="text-2xl font-bold mt-2">{metric.value}</span>
          </div>
        ))}
      </div>

      {/* Quick Action Buttons */}
      <div className="flex flex-wrap gap-4 mt-4">
        <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
          <Plus className="w-4 h-4" /> Add New Lead
        </button>
        <button className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition">
          <FileText className="w-4 h-4" /> Create Task
        </button>
        <button className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 transition">
          <BarChart2 className="w-4 h-4" /> View Reports
        </button>
      </div>

      {/* Lead Table */}
      <div className="overflow-x-auto mt-6 bg-white shadow rounded-lg">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-2 text-left text-gray-600">Lead Name</th>
              <th className="px-4 py-2 text-left text-gray-600">Contact</th>
              <th className="px-4 py-2 text-left text-gray-600">Status</th>
              <th className="px-4 py-2 text-left text-gray-600">Next Follow-Up</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead, idx) => (
              <tr key={idx} className="border-b hover:bg-gray-50 transition">
                <td className="px-4 py-2 font-medium">{lead.name}</td>
                <td className="px-4 py-2">{lead.contact}</td>
                <td className="px-4 py-2">{statusBadge(lead.status)}</td>
                <td className="px-4 py-2">{lead.nextFollowUp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Revenue Chart */}
      <div className="mt-6 bg-white shadow rounded-lg p-4">
        <h2 className="text-lg font-bold mb-4">Revenue Overview</h2>
        <div className="w-full h-64 bg-gray-100 flex items-center justify-center rounded">
          <span className="text-gray-400">[Revenue Chart Placeholder]</span>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="mt-6 bg-white shadow rounded-lg p-4">
        <h2 className="text-lg font-bold mb-4">Recent Activities</h2>
        <ul className="space-y-2">
          {recentActivities.map((act, idx) => (
            <li
              key={idx}
              className="flex justify-between items-center border-b py-2 hover:bg-gray-50 transition px-2 rounded"
            >
              <div className="flex items-center gap-2">
                {activityIcon(act.type)}
                <span>{act.activity}</span>
              </div>
              <span className="text-gray-400 text-sm">{act.time}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default HomePage;