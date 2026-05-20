import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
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
import DashboardLayout from "./components/DashSidebar/DashboardLayout";
import ClientProjects from "./pages/client/ClientProjects";
import ClientProjectDetails from "./pages/client/ClientProjectDetails";
function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route
            path="/"
            element={<Navigate to="/client/project/1" replace />}
          />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/client/projects" element={<ClientProjects />} />
          <Route
            path="/client/project/:projectId"
            element={<ClientProjectDetails />}
          />

          {/* Dashboard */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <Dashboard />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/client-projects"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <ClientProjects />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/client/project/:projectId"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <ClientProjectDetails />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          {/* Activities route  */}
          <Route
            path="/dashboard/activities"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <Activities />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />
          {/* Reports route  */}
          <Route
            path="/dashboard/reports"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <Reports />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />
          {/* Settings route  */}
          <Route
            path="/dashboard/settings"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <Settings />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />
          {/* Tasks route  */}
          <Route
            path="/dashboard/tasks"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <Task />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />
          {/* Lead Table route  */}
          <Route
            path="/dashboard/leads"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <LeadTable />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />
          {/* Revenue Chart route  */}
          <Route
            path="/dashboard/revenue-chart"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <RevenueChart />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          {/* Top Metrics Cards route  */}
          <Route
            path="/dashboard/top-metrics"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <TopMetricsCard />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
