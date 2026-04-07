import React, { useState } from "react";

const Reports = () => {
  const [reports, setReports] = useState([
    { id: 1, name: "Lead Conversion", type: "Leads", value: 24, date: "2026-04-06" },
    { id: 2, name: "Revenue", type: "Sales", value: 4500, date: "2026-04-06" },
    { id: 3, name: "Completed Tasks", type: "Tasks", value: 12, date: "2026-04-06" },
  ]);

  const [search, setSearch] = useState("");

  const filteredReports = reports.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 ml-64"> {/* sidebar space */}
      <h1 className="text-2xl font-bold mb-4">Reports</h1>

      {/* Search */}
      <input
        type="text"
        placeholder="Search reports..."
        className="mb-4 px-4 py-2 border rounded-lg w-full"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Report Table */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Type</th>
              <th className="p-3">Value</th>
              <th className="p-3">Date</th>
            </tr>
          </thead>

          <tbody>
            {filteredReports.length > 0 ? (
              filteredReports.map((item) => (
                <tr key={item.id} className="border-t">
                  <td className="p-3">{item.name}</td>
                  <td className="p-3">{item.type}</td>
                  <td className="p-3">{item.value}</td>
                  <td className="p-3">{item.date}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center p-4 text-gray-500">
                  No reports found 😢
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Reports;