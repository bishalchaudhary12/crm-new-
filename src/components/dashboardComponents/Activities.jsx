import React, { useState } from "react";

const Activities = () => {
  const [activities, setActivities] = useState([
    {
      id: 1,
      title: "Follow-up Call",
      category: "Call",
      contactType: "Client",
      contactPerson: "Aman Shah",
      company: "ABC Pvt Ltd",
      phone: "9800000000",
      callDetails: {
        duration: "20 min",
        notes: "Discussed pricing and features",
        outcome: "Interested",
      },
      taskDetails: {},
      projectDetails: {},
      status: "Completed",
      priority: "High",
      date: "2026-04-06",
      description:
        "Client wants a modern website with admin dashboard, payment integration, and responsive UI design.",
    },
    {
      id: 2,
      title: "Personal Call",
      category: "Call",
      contactType: "Personal",
      contactPerson: "Suresh",
      company: "",
      phone: "9811111111",
      callDetails: {
        duration: "10 min",
        notes: "Casual discussion",
        outcome: "N/A",
      },
      taskDetails: {},
      projectDetails: {},
      status: "Pending",
      priority: "Low",
      date: "2026-04-08",
      description: "Personal discussion",
    },
    {
      id: 3,
      title: "Frontend Task",
      category: "Task",
      contactType: "Internal",
      contactPerson: "Manager",
      company: "XYZ Company",
      callDetails: {},
      taskDetails: {
        assignedBy: "Manager",
        assignedTo: "Bishal",
        deadline: "2026-04-12",
        progress: "60%",
      },
      projectDetails: {},
      status: "In Progress",
      priority: "Medium",
      date: "2026-04-07",
      description:
        "Complete dashboard UI with responsive design and charts integration.",
    },
  ]);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");
  const [openId, setOpenId] = useState(null);

  // ➕ Add Activity
  const handleAdd = () => {
    const title = prompt("Enter activity title:");
    const category = prompt("Enter category (Call/Task):");

    if (!title || !category) return;

    const newActivity = {
      id: Date.now(),
      title,
      category,
      contactType: "Client",
      contactPerson: "New Person",
      company: "",
      callDetails: {},
      taskDetails: {},
      projectDetails: {},
      status: "Pending",
      priority: "Low",
      date: new Date().toISOString().split("T")[0],
      description: "New activity added",
    };

    setActivities([newActivity, ...activities]);
  };

  // ✏️ Edit Activity
  const handleEdit = (id) => {
    const updatedTitle = prompt("Enter new title:");

    if (!updatedTitle) return;

    setActivities(
      activities.map((item) =>
        item.id === id ? { ...item, title: updatedTitle } : item
      )
    );
  };

  // 🔍 Filter + Search
  const filteredActivities = activities.filter((item) => {
    return (
      item.title.toLowerCase().includes(search.toLowerCase()) &&
      (filter === "" || item.category === filter)
    );
  });

  // 🎨 Status Color
  const getStatusColor = (status) => {
    if (status === "Completed") return "bg-green-500";
    if (status === "Pending") return "bg-yellow-500";
    if (status === "In Progress") return "bg-blue-500";
    return "bg-gray-500";
  };

  // 🎨 Priority Color
  const getPriorityColor = (priority) => {
    if (priority === "High") return "bg-red-500";
    if (priority === "Medium") return "bg-orange-500";
    return "bg-gray-500";
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Activities</h1>

        <button
          onClick={handleAdd}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg"
        >
          ➕ Add Activity
        </button>
      </div>

      {/* Search + Filter */}
      <div className="flex gap-3 mb-4">
        <input
          type="text"
          placeholder="Search activity..."
          className="px-4 py-2 border rounded-lg w-full"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="px-4 py-2 border rounded-lg"
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="">All</option>
          <option value="Call">Call</option>
          <option value="Task">Task</option>
          <option value="Meeting">Meeting</option>
          <option value="Project">Project</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">Title</th>
              <th className="p-3">Category</th>
              <th className="p-3">Type</th>
              <th className="p-3">Person</th>
              <th className="p-3">Company</th>
              <th className="p-3">Priority</th>
              <th className="p-3">Status</th>
              <th className="p-3">Date</th>
              <th className="p-3">Description</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredActivities.map((item) => (
              <React.Fragment key={item.id}>
                <tr
                  className="border-t cursor-pointer hover:bg-gray-50"
                  onClick={() =>
                    setOpenId(openId === item.id ? null : item.id)
                  }
                >
                  <td className="p-3">{item.title}</td>
                  <td className="p-3">{item.category}</td>

                  <td className="p-3">
                    <span className="px-2 py-1 bg-purple-500 text-white text-xs rounded">
                      {item.contactType}
                    </span>
                  </td>

                  <td className="p-3">{item.contactPerson}</td>

                  <td className="p-3">
                    {item.company ? item.company : "—"}
                  </td>

                  <td className="p-3">
                    <span
                      className={`px-2 py-1 text-white text-sm rounded ${getPriorityColor(
                        item.priority
                      )}`}
                    >
                      {item.priority}
                    </span>
                  </td>

                  <td className="p-3">
                    <span
                      className={`px-2 py-1 text-white text-sm rounded ${getStatusColor(
                        item.status
                      )}`}
                    >
                      {item.status}
                    </span>
                  </td>

                  <td className="p-3">{item.date}</td>

                  <td className="p-3">
                    <div className="relative group max-w-37.5 truncate">
                      {item.description}
                      <div className="absolute hidden group-hover:block bg-black text-white text-xs p-2 rounded w-64 z-10">
                        {item.description}
                      </div>
                    </div>
                  </td>

                  {/* Action */}
                  <td className="p-3">
                    <button
                      className="text-blue-500"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleEdit(item.id);
                      }}
                    >
                      Edit
                    </button>
                  </td>
                </tr>

                {/* Expand */}
                {openId === item.id && (
                  <tr className="bg-gray-50">
                    <td colSpan="10" className="p-4">
                      <p><b>Contact Type:</b> {item.contactType}</p>
                      <p><b>Person:</b> {item.contactPerson}</p>
                      {item.company && <p><b>Company:</b> {item.company}</p>}
                      {item.phone && <p><b>Phone:</b> {item.phone}</p>}

                      {item.category === "Call" && (
                        <>
                          <p><b>Duration:</b> {item.callDetails.duration}</p>
                          <p><b>Notes:</b> {item.callDetails.notes}</p>
                          <p><b>Outcome:</b> {item.callDetails.outcome}</p>
                        </>
                      )}

                      {item.category === "Task" && (
                        <>
                          <p><b>Assigned By:</b> {item.taskDetails.assignedBy}</p>
                          <p><b>Assigned To:</b> {item.taskDetails.assignedTo}</p>
                          <p><b>Deadline:</b> {item.taskDetails.deadline}</p>
                          <p><b>Progress:</b> {item.taskDetails.progress}</p>
                        </>
                      )}
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Activities;