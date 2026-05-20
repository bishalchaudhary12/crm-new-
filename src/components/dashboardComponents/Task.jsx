import React, { useState } from "react";

const Task = () => {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Design Homepage",
      assignedTo: "Alice",
      priority: "High",
      status: "Pending",
      dueDate: "2026-04-10",
    },
    {
      id: 2,
      title: "Client Follow-up",
      assignedTo: "Bob",
      priority: "Medium",
      status: "In Progress",
      dueDate: "2026-04-07",
    },
  ]);

  const [search, setSearch] = useState("");

  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase()),
  );

  const handleDelete = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const toggleStatus = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? {
              ...task,
              status: task.status === "Completed" ? "Pending" : "Completed",
            }
          : task,
      ),
    );
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Tasks</h1>

      <input
        type="text"
        placeholder="Search task..."
        className="mb-4 px-4 py-2 border rounded w-full"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">Title</th>
              <th className="p-3">Assigned To</th>
              <th className="p-3">Priority</th>
              <th className="p-3">Status</th>
              <th className="p-3">Due Date</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredTasks.length > 0 ? (
              filteredTasks.map((task) => (
                <tr key={task.id} className="border-t">
                  <td className="p-3">{task.title}</td>
                  <td className="p-3">{task.assignedTo}</td>
                  <td className="p-3">{task.priority}</td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-1 rounded text-white text-sm ${
                        task.status === "Completed"
                          ? "bg-green-500"
                          : "bg-yellow-500"
                      }`}
                    >
                      {task.status}
                    </span>
                  </td>
                  <td className="p-3">{task.dueDate}</td>
                  <td className="p-3">
                    <button
                      onClick={() => toggleStatus(task.id)}
                      className="text-blue-500 mr-2"
                    >
                      Toggle Status
                    </button>
                    <button
                      onClick={() => handleDelete(task.id)}
                      className="text-red-500"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center p-4 text-gray-500">
                  No tasks found 😢
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Task;
