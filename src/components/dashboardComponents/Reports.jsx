import React, { useState } from "react";

const Reports = () => {
  // 👉 Mock Activities (Task Report source)
  const [activities] = useState([
    {
      id: 1,
      title: "Frontend Task",
      category: "Task",
      assignedBy: "Manager",
      assignedTo: "Bishal",
      status: "Completed",
      completedDate: "2026-04-10",
      progress: "100%",
    },
    {
      id: 2,
      title: "Backend API",
      category: "Task",
      assignedBy: "CTO",
      assignedTo: "Ramesh",
      status: "In Progress",
      completedDate: null,
      progress: "60%",
    },
  ]);

  // 👉 Mock Leads (Sales Report source)
  const [leads] = useState([
    {
      id: 1,
      name: "Pushparaj Shah",
      status: "Converted",
      convertedDate: "2026-04-07",
      dealAmount: 5000,
      assignedTo: "Ranjit",
    },
    {
      id: 2,
      name: "Anuj Chaudhary",
      status: "Contacted",
      convertedDate: null,
      dealAmount: 0,
      assignedTo: "Sita",
    },
  ]);

  const [search, setSearch] = useState("");

  // 🔍 FILTERS
  const completedTasks = activities.filter(
    (a) => a.category === "Task" && a.status === "Completed",
  );

  const inProgressTasks = activities.filter(
    (a) => a.category === "Task" && a.status === "In Progress",
  );

  const convertedLeads = leads.filter((l) => l.status === "Converted");

  const totalRevenue = convertedLeads.reduce(
    (sum, lead) => sum + lead.dealAmount,
    0,
  );

  // 🔍 SEARCH (global)
  const searchText = search.toLowerCase();

  const filteredTasks = completedTasks.filter((t) =>
    t.title.toLowerCase().includes(searchText),
  );

  const filteredLeads = convertedLeads.filter((l) =>
    l.name.toLowerCase().includes(searchText),
  );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Reports Dashboard</h1>

      {/* Search */}
      <input
        type="text"
        placeholder="Search reports..."
        className="mb-6 px-4 py-2 border rounded w-full"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* 🔥 SUMMARY CARDS */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="p-4 bg-blue-500 text-white rounded">
          <h2 className="text-lg">Completed Tasks</h2>
          <p className="text-2xl font-bold">{completedTasks.length}</p>
        </div>

        <div className="p-4 bg-yellow-500 text-white rounded">
          <h2 className="text-lg">In Progress</h2>
          <p className="text-2xl font-bold">{inProgressTasks.length}</p>
        </div>

        <div className="p-4 bg-green-500 text-white rounded">
          <h2 className="text-lg">Converted Leads</h2>
          <p className="text-2xl font-bold">{convertedLeads.length}</p>
        </div>

        <div className="p-4 bg-purple-500 text-white rounded">
          <h2 className="text-lg">Total Revenue</h2>
          <p className="text-2xl font-bold">₹ {totalRevenue}</p>
        </div>
      </div>

      {/* ================= TASK REPORT ================= */}
      <h2 className="text-xl font-bold mb-2">Completed Tasks Report</h2>

      <div className="bg-white shadow rounded mb-6">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">Task</th>
              <th className="p-3">Assigned By</th>
              <th className="p-3">Assigned To</th>
              <th className="p-3">Progress</th>
              <th className="p-3">Completed Date</th>
            </tr>
          </thead>

          <tbody>
            {filteredTasks.map((task) => (
              <tr key={task.id} className="border-t">
                <td className="p-3">{task.title}</td>
                <td className="p-3">{task.assignedBy}</td>
                <td className="p-3">{task.assignedTo}</td>
                <td className="p-3">{task.progress}</td>
                <td className="p-3">{task.completedDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ================= LEADS REPORT ================= */}
      <h2 className="text-xl font-bold mb-2">Lead Conversion Report</h2>

      <div className="bg-white shadow rounded">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Assigned To</th>
              <th className="p-3">Deal Amount</th>
              <th className="p-3">Converted Date</th>
            </tr>
          </thead>

          <tbody>
            {filteredLeads.map((lead) => (
              <tr key={lead.id} className="border-t">
                <td className="p-3">{lead.name}</td>
                <td className="p-3">{lead.assignedTo}</td>
                <td className="p-3">₹ {lead.dealAmount}</td>
                <td className="p-3">{lead.convertedDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Reports;
