import React, { useState } from "react";

const Settings = () => {
  const [user, setUser] = useState({
    name: "Bishal Chaudhary",
    email: "bishal@example.com",
    password: "",
    notifications: true,
    theme: "light",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setUser((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSave = () => {
    alert("Settings saved successfully!");
    console.log(user);
  };

  return (
    <div className="p-6 ml-64">
      <h1 className="text-2xl font-bold mb-4">Settings</h1>

      {/* Profile */}
      <div className="mb-6">
        <h2 className="font-semibold mb-2">Profile</h2>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={user.name}
          onChange={handleChange}
          className="mb-2 px-4 py-2 border rounded w-full"
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={user.email}
          onChange={handleChange}
          className="mb-2 px-4 py-2 border rounded w-full"
        />
        <input
          type="password"
          name="password"
          placeholder="New Password"
          value={user.password}
          onChange={handleChange}
          className="mb-2 px-4 py-2 border rounded w-full"
        />
      </div>

      {/* Notifications */}
      <div className="mb-6">
        <h2 className="font-semibold mb-2">Notifications</h2>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="notifications"
            checked={user.notifications}
            onChange={handleChange}
          />
          Enable email notifications
        </label>
      </div>

      {/* Theme */}
      <div className="mb-6">
        <h2 className="font-semibold mb-2">Appearance</h2>
        <select
          name="theme"
          value={user.theme}
          onChange={handleChange}
          className="px-4 py-2 border rounded"
        >
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
      </div>

      <button
        onClick={handleSave}
        className="px-6 py-2 bg-blue-500 text-white rounded"
      >
        Save Changes
      </button>
    </div>
  );
};

export default Settings;