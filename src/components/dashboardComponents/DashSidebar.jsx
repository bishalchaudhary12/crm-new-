import React, { useContext, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "@/context/AuthContext";
import {
  Home,
  UserCog,
  BarChart3,
  Settings,
  Menu,
  Activity,
  FileCheck,
  ClipboardMinus,
  ChartBarIncreasing,
  Briefcase,
} from "lucide-react";
import { motion } from "framer-motion";

const DashboardNavbar = ({ collapsed, setCollapsed }) => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const navItems = [
    { name: "Home", path: "/dashboard", icon: Home },
    {
      name: "Client Projects",
      path: "/dashboard/client-projects",
      icon: Briefcase,
    },
    { name: "Activities", path: "/dashboard/activities", icon: Activity },
    { name: "Reports", path: "/dashboard/reports", icon: ClipboardMinus },
    { name: "Settings", path: "/dashboard/settings", icon: Settings },
    { name: "Tasks", path: "/dashboard/tasks", icon: FileCheck },
    {
      name: "Top Metrics",
      path: "/dashboard/top-metrics",
      icon: ChartBarIncreasing,
    },
    { name: "Lead Table", path: "/dashboard/leads", icon: UserCog },
    {
      name: "Revenue Chart",
      path: "/dashboard/revenue-chart",
      icon: BarChart3,
    },
  ];

  return (
    <div
      className={`fixed top-0 left-0 h-screen bg-zinc-900 text-white shadow-xl z-50 flex flex-col justify-between overflow-hidden transition-all duration-300 ease-out ${
        collapsed ? "w-20" : "w-64"
      }`}
    >
      {/* Logo & Toggle */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-gray-700">
        {!collapsed && (
          <h1 className="text-xl font-bold tracking-wide">Smart CRM</h1>
        )}
        <button onClick={() => setCollapsed(!collapsed)}>
          <Menu className="w-6 h-6 text-white hover:text-blue-400 transition" />
        </button>
      </div>

      {/* Navigation Links */}
      <div className="flex flex-col gap-2 mt-4 px-2">
        {navItems.map((item, i) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;

          return (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              whileHover={{ x: 2 }}
              whileTap={{ x: 4 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link
                to={item.path}
                className={`flex items-center ${collapsed ? "justify-center" : "gap-3"} px-3 py-2 rounded-lg transition-all duration-300 relative ${
                  isActive
                    ? "bg-blue-500 text-white shadow-lg ring-1 ring-blue-400"
                    : "text-gray-300 hover:bg-gray-700 hover:text-white"
                }`}
              >
                <Icon className="w-5 h-5" />
                {!collapsed && <span className="font-medium">{item.name}</span>}

                {/* Active Glow Box */}
                {isActive && !collapsed && (
                  <motion.div
                    layoutId="active-bg"
                    className="absolute inset-0 bg-blue-500/20 rounded-lg pointer-events-none"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* Profile Box */}
      <div className="px-3 py-4 border-t border-gray-700">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex items-center gap-3 w-full"
        >
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
            {user?.name?.charAt(0)?.toUpperCase() || "U"}
          </div>
          {!collapsed && (
            <span className="font-medium">{user?.name || "Profile"}</span>
          )}
        </button>

        {menuOpen && !collapsed && (
          <div className="mt-3 bg-zinc-800 text-white border border-gray-700 rounded-lg shadow-lg">
            <Link
              to="/dashboard/settings"
              className="block px-4 py-2 hover:bg-gray-700 transition"
            >
              Settings
            </Link>
            <button
              onClick={handleLogout}
              className="w-full text-left px-4 py-2 text-red-500 hover:bg-red-700 transition"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardNavbar;
