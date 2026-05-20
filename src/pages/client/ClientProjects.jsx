//ClientProjects.jsx

import React from "react";
import { Link } from "react-router-dom";

const ClientProjects = () => {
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

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900">My Projects</h1>

          <p className="text-gray-600 mt-2">
            Track your project progress and team activity.
          </p>
        </div>

        {/* Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <Link
              key={project.id}
              to={`/dashboard/client/project/${project.id}`}
            >
              <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition cursor-pointer">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900">
                    {project.title}
                  </h2>

                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                    {project.status}
                  </span>
                </div>

                <p className="text-gray-500 mt-2">
                  Deadline: {project.deadline}
                </p>

                {/* Progress */}
                <div className="mt-6">
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-700 font-medium">
                      Overall Progress
                    </span>

                    <span className="font-bold text-blue-600">
                      {project.progress}%
                    </span>
                  </div>

                  <div className="w-full bg-gray-200 h-3 rounded-full">
                    <div
                      className="bg-blue-500 h-3 rounded-full"
                      style={{
                        width: `${project.progress}%`,
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ClientProjects;
