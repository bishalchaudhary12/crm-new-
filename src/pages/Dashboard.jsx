// Dashboard.jsx
import React, { useContext } from "react";
import { AuthContext } from "@/context/AuthContext";
import {
  CheckCircle,
  Clock,
  Mail,
  Code2,
  Database,
  Brain,
  Server,
  Activity,
  Bug,
} from "lucide-react";

const Dashboard = () => {
  const { user } = useContext(AuthContext);

  const firstName = user?.name?.split(" ")[0] || "User";

  // =========================
  // TECH STACK DATA
  // =========================
  const techStacks = [
    {
      title: "Frontend",
      tech: "React / Next.js",
      projects: 12,
      color: "bg-blue-500",
      icon: <Code2 className="w-6 h-6 text-white" />,
    },
    {
      title: "Backend",
      tech: "Laravel / Express",
      projects: 8,
      color: "bg-green-500",
      icon: <Server className="w-6 h-6 text-white" />,
    },
    {
      title: "Database",
      tech: "MongoDB / MySQL",
      projects: 10,
      color: "bg-yellow-500",
      icon: <Database className="w-6 h-6 text-white" />,
    },
    {
      title: "Machine Learning",
      tech: "Python / TensorFlow",
      projects: 4,
      color: "bg-purple-500",
      icon: <Brain className="w-6 h-6 text-white" />,
    },
  ];

  // =========================
  // PROJECT PROGRESS
  // =========================
  const projectProgress = [
    {
      name: "Ecommerce CRM",
      tech: "React + Express",
      progress: 75,
    },
    {
      name: "School ERP System",
      tech: "Laravel + MySQL",
      progress: 45,
    },
    {
      name: "AI Chatbot",
      tech: "Python ML",
      progress: 90,
    },
    {
      name: "Ticket Booking App",
      tech: "Next.js + MongoDB",
      progress: 60,
    },
  ];

  // =========================
  // DEVELOPERS
  // =========================
  const developers = [
    {
      name: "Ramesh",
      role: "Frontend Developer",
      task: "Dashboard UI",
      status: "Working",
    },
    {
      name: "Sita",
      role: "Backend Developer",
      task: "Laravel API",
      status: "Completed",
    },
    {
      name: "Hari",
      role: "Database Engineer",
      task: "MongoDB Schema",
      status: "Pending",
    },
    {
      name: "Aayush",
      role: "ML Engineer",
      task: "AI Prediction Model",
      status: "Working",
    },
  ];

  // =========================
  // ACTIVITIES
  // =========================
  const recentActivities = [
    {
      text: "Login API completed",
      type: "success",
      time: "1 hour ago",
    },
    {
      text: "Bug found in payment gateway",
      type: "bug",
      time: "3 hours ago",
    },
    {
      text: "Client requested Laravel website",
      type: "client",
      time: "5 hours ago",
    },
    {
      text: "Database connected successfully",
      type: "success",
      time: "Yesterday",
    },
  ];

  // =========================
  // STATUS BADGE
  // =========================
  const statusBadge = (status) => {
    switch (status) {
      case "Working":
        return (
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
            Working
          </span>
        );

      case "Completed":
        return (
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
            Completed
          </span>
        );

      case "Pending":
        return (
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-700">
            Pending
          </span>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <main className="space-y-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* ========================= */}
          {/* HEADER */}
          {/* ========================= */}
          <div>
            <h1 className="text-4xl font-bold text-gray-900">
              Welcome, <span className="text-blue-600">{firstName}</span>
            </h1>

            <p className="text-gray-600 mt-2">
              Manage all company projects, developers, and technologies from one
              dashboard.
            </p>
          </div>

          {/* ========================= */}
          {/* TECH STACK CARDS */}
          {/* ========================= */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {techStacks.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition"
              >
                <div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center ${item.color}`}
                >
                  {item.icon}
                </div>

                <h2 className="text-xl font-bold mt-4 text-gray-900">
                  {item.title}
                </h2>

                <p className="text-gray-500 mt-1">{item.tech}</p>

                <div className="mt-4">
                  <span className="text-3xl font-bold text-gray-900">
                    {item.projects}
                  </span>

                  <span className="text-gray-500 ml-2">Active Projects</span>
                </div>
              </div>
            ))}
          </div>

          {/* ========================= */}
          {/* PROJECT PROGRESS */}
          {/* ========================= */}
          <div className="bg-white rounded-2xl shadow-md p-6">
            <div className="flex items-center gap-2 mb-6">
              <Activity className="w-6 h-6 text-blue-600" />
              <h2 className="text-2xl font-bold text-gray-900">
                Live Project Progress
              </h2>
            </div>

            <div className="space-y-6">
              {projectProgress.map((project, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {project.name}
                      </h3>

                      <p className="text-sm text-gray-500">{project.tech}</p>
                    </div>

                    <span className="font-bold text-blue-600">
                      {project.progress}%
                    </span>
                  </div>

                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-blue-500 h-3 rounded-full"
                      style={{ width: `${project.progress}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ========================= */}
          {/* DEVELOPERS TABLE */}
          {/* ========================= */}
          <div className="bg-white rounded-2xl shadow-md p-6 overflow-x-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Developers Working Status
            </h2>

            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3">Developer</th>
                  <th className="text-left py-3">Role</th>
                  <th className="text-left py-3">Current Task</th>
                  <th className="text-left py-3">Status</th>
                </tr>
              </thead>

              <tbody>
                {developers.map((dev, index) => (
                  <tr
                    key={index}
                    className="border-b last:border-none hover:bg-gray-50"
                  >
                    <td className="py-4 font-medium">{dev.name}</td>

                    <td className="py-4 text-gray-600">{dev.role}</td>

                    <td className="py-4">{dev.task}</td>

                    <td className="py-4">{statusBadge(dev.status)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* ========================= */}
          {/* RECENT ACTIVITY */}
          {/* ========================= */}
          <div className="bg-white rounded-2xl shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Recent Activities
            </h2>

            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center border-b pb-4 last:border-none"
                >
                  <div className="flex items-center gap-3">
                    {activity.type === "success" && (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    )}

                    {activity.type === "bug" && (
                      <Bug className="w-5 h-5 text-red-500" />
                    )}

                    {activity.type === "client" && (
                      <Mail className="w-5 h-5 text-blue-500" />
                    )}

                    <span className="text-gray-800">{activity.text}</span>
                  </div>

                  <span className="text-sm text-gray-400">{activity.time}</span>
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
