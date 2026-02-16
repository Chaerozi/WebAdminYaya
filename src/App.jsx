import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import AdminLogin from "./pages/AdminLogin";
import ProtectedRoute from "./components/layout/protectedRoute";
import Sidebar from "./components/layout/Sidebar";
import AdminNavbar from "./components/layout/AdminNavbar";
import Payments from "./pages/Payments";
import Students from "./pages/Students";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import Media from "./pages/Media";
import Home from "./pages/Home";


import Dashboard from "./pages/Dashbord";
import Programs from "./pages/Programs";

function AdminLayout() {
  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50 flex">
        <Sidebar />

        <div className="flex-1 flex flex-col">
          <AdminNavbar />

          <div className="p-6">
            <Outlet />
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}

function App() {
  return (
    <Routes>
      {/* Redirect root ke login */}
      <Route path="/" element={<Navigate to="/admin/login" />} />

      {/* Login */}
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* Admin Protected */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="programs" element={<Programs />} />
        <Route path="payments" element={<Payments />} />
        <Route path="students" element={<Students />} />
        <Route path="reports" element={<Reports />} />
        <Route path="settings" element={<Settings />} />
        <Route path="media" element={<Media />} />
      </Route>

      {/* Public Home (kalau perlu) */}
      <Route path="/home" element={<Home />} />
    </Routes>
  );
}


export default App;
