import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import HomePage from "./pages/HomePage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Activities from "./components/dashboardComponents/Activities";
import ProtectedRoute from "./components/ProtectedRoute";
import Reports from "./components/dashboardComponents/Reports";
import Settings from "./components/dashboardComponents/Settings";
import Task from "./components/dashboardComponents/Task";
import LeadTable from "./components/dashboardComponents/LeadTable";
import RevenueChart from "./components/dashboardComponents/RevenueChart";
import TopMetricsCard from "./components/dashboardComponents/TopMetricsCard";
function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Dashboard */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          {/* Activities route  */}
          <Route
            path="/dashboard/activities"
            element={
              <ProtectedRoute>
                <Activities />
              </ProtectedRoute>

            }
          />
          {/* Reports route  */}
          <Route
            path="/dashboard/reports"
            element={
              <ProtectedRoute>
                <Reports />
              </ProtectedRoute>
            }
          />
          {/* Settings route  */}
          <Route
            path="/dashboard/settings"
            element={
              <ProtectedRoute>
                <Settings />
              </ProtectedRoute>
            }
          />
          {/* Tasks route  */}
          <Route
            path="/dashboard/tasks" 
            element={
              <ProtectedRoute>
                <Task />  
              </ProtectedRoute>
            }
          />
          {/* Lead Table route  */}
          <Route
            path="/dashboard/leads"
            element={
              <ProtectedRoute>
                <LeadTable />
              </ProtectedRoute>
            }
          />
          {/* Revenue Chart route  */}
          <Route
            path="/dashboard/revenue-chart"
            element={
              <ProtectedRoute>
                <RevenueChart />
              </ProtectedRoute>
            }
          />

          {/* Top Metrics Cards route  */}
          <Route
            path="/dashboard/top-metrics"


            element={
              <ProtectedRoute>
                <TopMetricsCard />
              </ProtectedRoute>
            }
          />

        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
