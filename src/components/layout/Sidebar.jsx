import { supabase } from "../../lib/supabase";
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  LayoutDashboard,
  BookOpen,
  Users,
  CreditCard,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X,
  Image
} from "lucide-react";
import Logo from "../../assets/Logo.jpg";

export default function Sidebar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      setOpen(false);

      await supabase.auth.signOut();

      toast.success("Logout berhasil 👋");

      navigate("/admin/login", { replace: true });

    } catch (error) {
      console.error(error);
      toast.error("Gagal logout");
    }
  };

  return (
    <>
      {/* MOBILE TOP BAR */}
      <div className="lg:hidden flex items-center justify-between bg-white px-4 py-3 shadow-md">
        <div className="flex items-center gap-3">
          <img
            src={Logo}
            alt="Logo"
            className="w-10 h-10 rounded-xl object-cover"
          />
          <h1 className="font-semibold text-gray-800">
            Khadijah Admin
          </h1>
        </div>

        <button onClick={() => setOpen(true)}>
          <Menu size={24} />
        </button>
      </div>

      {/* OVERLAY */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <div
        className={`
          fixed lg:static top-0 left-0 h-screen w-72 bg-gray-100 p-6
          flex flex-col justify-between z-50
          transform transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
        `}
      >
        {/* CLOSE BUTTON MOBILE */}
        <div className="lg:hidden flex justify-end mb-4">
          <button onClick={() => setOpen(false)}>
            <X size={24} />
          </button>
        </div>

        {/* TOP SECTION */}
        <div>
          {/* Logo */}
          <div className="flex items-center gap-4 mb-10">
            <div className="w-14 h-14 rounded-2xl overflow-hidden shadow-md bg-white">
              <img
                src={Logo}
                alt="Khadijah Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-gray-800">
                Khadijah
              </h1>
              <p className="text-sm text-gray-500">
                Islamic School Admin
              </p>
            </div>
          </div>

          {/* Menu */}
          <nav className="space-y-3">
            <SidebarItem to="/admin/dashboard" icon={<LayoutDashboard size={20} />} label="Dashboard" />
            <SidebarItem to="/admin/programs" icon={<BookOpen size={20} />} label="Programs" />
            <SidebarItem to="/admin/students" icon={<Users size={20} />} label="Students" />
            <SidebarItem to="/admin/payments" icon={<CreditCard size={20} />} label="Payments" />
            <SidebarItem to="/admin/reports" icon={<BarChart3 size={20} />} label="Reports" />
            <SidebarItem to="/admin/media" icon={<Image size={20} />} label="Media" />

            <SidebarItem to="/admin/settings" icon={<Settings size={20} />} label="Settings" />
          </nav>
        </div>

        {/* LOGOUT */}
        <div className="pt-6 border-t border-gray-200">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 text-red-500 hover:text-red-600 font-medium transition w-full"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </div>
    </>
  );
}

function SidebarItem({ to, icon, label }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-4 px-4 py-4 rounded-2xl transition-all font-medium text-base
        ${
          isActive
            ? "bg-yellow-500 text-white shadow-md scale-[1.02]"
            : "text-gray-700 hover:bg-yellow-100 hover:text-yellow-600 hover:translate-x-1"
        }`
      }
    >
      {icon}
      {label}
    </NavLink>
  );
}
