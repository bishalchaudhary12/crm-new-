import React, { useState } from "react";

const Activities = () => {
  const [activities, setActivities] = useState([
    {
      id: 1,
      name: "Client Call",
      type: "Call",
      status: "Completed",
      date: "2026-04-06",
    },
    {
      id: 2,
      name: "Project Meeting",
      type: "Meeting",
      status: "Pending",
      date: "2026-04-07",
    },
  ]);

  const [search, setSearch] = useState("");

  const filteredActivities = activities.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="p-6">
      {/* Title */}
      <h1 className="text-2xl font-bold mb-4">Activity</h1>

      {/* Search */}
      <input
        type="text"
        placeholder="Search activity..."
        className="mb-4 px-4 py-2 border rounded-lg w-full"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Table */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Type</th>
              <th className="p-3">Status</th>
              <th className="p-3">Date</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredActivities.map((item) => (
              <tr key={item.id} className="border-t">
                <td className="p-3">{item.name}</td>
                <td className="p-3">{item.type}</td>
                <td className="p-3">
                  <span
                    className={`px-2 py-1 rounded text-white text-sm ${
                      item.status === "Completed"
                        ? "bg-green-500"
                        : "bg-yellow-500"
                    }`}
                  >
                    {item.status}
                  </span>
                </td>
                <td className="p-3">{item.date}</td>
                <td className="p-3">
                  <button className="text-blue-500 mr-2">Edit</button>
                  <button className="text-red-500">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Activities
