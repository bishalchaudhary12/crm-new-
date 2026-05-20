// ClientProjectDetails.jsx

import React from "react";
import { Link, useParams } from "react-router-dom";
import {
  CheckCircle,
  Clock,
  Code2,
  Database,
  Server,
  Brain,
} from "lucide-react";

const ClientProjectDetails = () => {
  const { projectId } = useParams();

  const projects = [
    {
      id: 1,
      title: "Ecommerce CRM",
      progress: 78,
      status: "In Progress",
      deadline: "2026-06-20",
    },
    {
      id: 2,
      title: "School ERP System",
      progress: 45,
      status: "Pending",
      deadline: "2026-07-15",
    },
  ];

  const project =
    projects.find((item) => item.id === Number(projectId)) || projects[0];

  const developers = [
    {
      name: "Ramesh",
      role: "Frontend Developer",
      task: "React Dashboard UI",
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
      status: "Working",
    },
    {
      name: "Aayush",
      role: "ML Engineer",
      task: "AI Recommendation System",
      status: "Pending",
    },
  ];

  const activities = [
    {
      text: "Frontend UI Completed",
      time: "Today",
    },
    {
      text: "Backend API Connected",
      time: "Yesterday",
    },
    {
      text: "Database Created",
      time: "2 days ago",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-md p-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900">
                {project.title}
              </h1>

              <p className="text-gray-500 mt-2">
                Live project tracking dashboard
              </p>

              <p className="text-sm text-gray-600 mt-1">
                Deadline: {project.deadline}
              </p>

              <Link
                to="/dashboard/client-projects"
                className="inline-block mt-3 text-sm text-blue-600 hover:text-blue-800"
              >
                ← Back to projects
              </Link>
            </div>

            <span
              className={`px-4 py-2 rounded-full font-semibold ${
                project.status === "Completed"
                  ? "bg-green-100 text-green-700"
                  : project.status === "In Progress"
                    ? "bg-blue-100 text-blue-700"
                    : "bg-yellow-100 text-yellow-700"
              }`}
            >
              {project.status}
            </span>
          </div>

          {/* Overall Progress */}
          <div className="mt-8">
            <div className="flex justify-between mb-2">
              <span className="font-semibold text-gray-700">
                Overall Progress
              </span>

              <span className="font-bold text-blue-600">78%</span>
            </div>

            <div className="w-full bg-gray-200 rounded-full h-4">
              <div
                className="bg-blue-500 h-4 rounded-full"
                style={{ width: "78%" }}
              ></div>
            </div>
          </div>
        </div>

        {/* Progress Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Frontend */}
          <div className="bg-white rounded-2xl p-6 shadow-md">
            <div className="w-14 h-14 rounded-xl bg-blue-500 flex items-center justify-center">
              <Code2 className="text-white w-6 h-6" />
            </div>

            <h2 className="text-xl font-bold mt-4">Frontend</h2>

            <p className="text-gray-500 mt-1">React + Tailwind</p>

            <div className="mt-4">
              <div className="flex justify-between mb-2">
                <span>Progress</span>
                <span className="font-bold">90%</span>
              </div>

              <div className="w-full bg-gray-200 h-3 rounded-full">
                <div className="bg-blue-500 h-3 rounded-full w-[90%]"></div>
              </div>
            </div>
          </div>

          {/* Backend */}
          <div className="bg-white rounded-2xl p-6 shadow-md">
            <div className="w-14 h-14 rounded-xl bg-green-500 flex items-center justify-center">
              <Server className="text-white w-6 h-6" />
            </div>

            <h2 className="text-xl font-bold mt-4">Backend</h2>

            <p className="text-gray-500 mt-1">Laravel + Express</p>

            <div className="mt-4">
              <div className="flex justify-between mb-2">
                <span>Progress</span>
                <span className="font-bold">70%</span>
              </div>

              <div className="w-full bg-gray-200 h-3 rounded-full">
                <div className="bg-green-500 h-3 rounded-full w-[70%]"></div>
              </div>
            </div>
          </div>

          {/* Database */}
          <div className="bg-white rounded-2xl p-6 shadow-md">
            <div className="w-14 h-14 rounded-xl bg-yellow-500 flex items-center justify-center">
              <Database className="text-white w-6 h-6" />
            </div>

            <h2 className="text-xl font-bold mt-4">Database</h2>

            <p className="text-gray-500 mt-1">MongoDB</p>

            <div className="mt-4">
              <div className="flex justify-between mb-2">
                <span>Progress</span>
                <span className="font-bold">100%</span>
              </div>

              <div className="w-full bg-gray-200 h-3 rounded-full">
                <div className="bg-yellow-500 h-3 rounded-full w-full"></div>
              </div>
            </div>
          </div>

          {/* ML */}
          <div className="bg-white rounded-2xl p-6 shadow-md">
            <div className="w-14 h-14 rounded-xl bg-purple-500 flex items-center justify-center">
              <Brain className="text-white w-6 h-6" />
            </div>

            <h2 className="text-xl font-bold mt-4">Machine Learning</h2>

            <p className="text-gray-500 mt-1">Python + TensorFlow</p>

            <div className="mt-4">
              <div className="flex justify-between mb-2">
                <span>Progress</span>
                <span className="font-bold">40%</span>
              </div>

              <div className="w-full bg-gray-200 h-3 rounded-full">
                <div className="bg-purple-500 h-3 rounded-full w-[40%]"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Developers */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-2xl font-bold mb-6">Developers Working</h2>

          <div className="space-y-4">
            {developers.map((dev, index) => (
              <div
                key={index}
                className="border rounded-xl p-4 flex justify-between items-center"
              >
                <div>
                  <h3 className="font-bold text-gray-900">{dev.name}</h3>

                  <p className="text-gray-500">{dev.role}</p>

                  <p className="mt-1 text-sm text-blue-600">{dev.task}</p>
                </div>

                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    dev.status === "Completed"
                      ? "bg-green-100 text-green-700"
                      : dev.status === "Working"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {dev.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Activities */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-2xl font-bold mb-6">Recent Activity</h2>

          <div className="space-y-4">
            {activities.map((activity, index) => (
              <div
                key={index}
                className="flex items-center justify-between border-b pb-4 last:border-none"
              >
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />

                  <span className="text-gray-800">{activity.text}</span>
                </div>

                <span className="text-sm text-gray-400">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientProjectDetails;
