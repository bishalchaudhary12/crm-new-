import React, { useState } from "react";

const Leads = () => {
  const [leads, setLeads] = useState([
    {
      id: 1,
      name: "Pushparaj shah",
      company: "ABC Corp",
      email: "pushparaj@abc.com",
      phone: "1234567890",
      source: "Website",
      assignedTo: "Ranjit",
      status: "New",
      dateAdded: "2026-04-05",
    },
    {
      id: 2,
      name: "Anuj Chaudhary",
      company: "XYZ Ltd",
      email: "anuj@xyz.com",
      phone: "9876543210",
      source: "Referral",
      assignedTo: "Sita",
      status: "Contacted",
      dateAdded: "2026-04-06",
    },
  ]);

  const [search, setSearch] = useState("");

  const filteredLeads = leads.filter((lead) =>
    lead.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id) => {
    setLeads(leads.filter((lead) => lead.id !== id));
  };

  return (
    <div className="p-6 ml-64">
      <h1 className="text-2xl font-bold mb-4">Leads</h1>

      <input
        type="text"
        placeholder="Search lead..."
        className="mb-4 px-4 py-2 border rounded w-full"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Company</th>
              <th className="p-3">Email</th>
              <th className="p-3">Phone</th>
              <th className="p-3">Source</th>
              <th className="p-3">Assigned To</th>
              <th className="p-3">Status</th>
              <th className="p-3">Date Added</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredLeads.length > 0 ? (
              filteredLeads.map((lead) => (
                <tr key={lead.id} className="border-t">
                  <td className="p-3">{lead.name}</td>
                  <td className="p-3">{lead.company}</td>
                  <td className="p-3">{lead.email}</td>
                  <td className="p-3">{lead.phone}</td>
                  <td className="p-3">{lead.source}</td>
                  <td className="p-3">{lead.assignedTo}</td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-1 rounded text-white text-sm ${
                        lead.status === "New"
                          ? "bg-blue-500"
                          : lead.status === "Contacted"
                          ? "bg-yellow-500"
                          : lead.status === "Converted"
                          ? "bg-green-500"
                          : "bg-red-500"
                      }`}
                    >
                      {lead.status}
                    </span>
                  </td>
                  <td className="p-3">{lead.dateAdded}</td>
                  <td className="p-3">
                    <button className="text-blue-500 mr-2">Edit</button>
                    <button
                      onClick={() => handleDelete(lead.id)}
                      className="text-red-500"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="9" className="text-center p-4 text-gray-500">
                  No leads found 😢
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Leads;