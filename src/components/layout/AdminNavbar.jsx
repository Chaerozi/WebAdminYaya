import { Bell, LogOut } from "lucide-react";
import Avatar from "../../assets/Profile.png";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../lib/supabase";

export default function AdminNavbar({ title = "Dashboard" }) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      setOpen(false);
      await supabase.auth.signOut();
      navigate("/admin/login", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error);
      window.location.href = "/admin/login";
    }
  };

  return (
    <div className="bg-white border-b border-gray-100 px-4 sm:px-6 py-4 flex items-center justify-between">

      {/* LEFT SIDE */}
      <div className="flex-1 min-w-0">
        <h1 className="text-lg sm:text-2xl font-semibold text-gray-800 truncate">
          {title}
        </h1>

        <p className="text-xs sm:text-sm text-gray-400 mt-1 hidden sm:block">
          Khadijah Islamic School Admin Panel
        </p>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex items-center gap-3 sm:gap-6 relative">

        {/* NOTIFICATION */}
        <button className="relative hover:text-yellow-600 transition">
          <Bell size={20} className="text-gray-600 sm:size-[22px]" />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        {/* PROFILE */}
        <div
          onClick={() => setOpen(!open)}
          className="flex items-center gap-2 sm:gap-3 cursor-pointer select-none"
        >
          {/* HIDE TEXT ON SMALL SCREEN */}
          <div className="text-right hidden md:block">
            <p className="font-semibold text-gray-800 text-sm">
              Admin
            </p>
            <p className="text-xs text-yellow-600 font-medium">
              SUPER ADMIN
            </p>
          </div>

          <img
            src={Avatar}
            alt="Admin Avatar"
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover border-2 border-yellow-500"
          />
        </div>

        {/* DROPDOWN */}
        {open && (
          <div className="absolute right-0 top-14 bg-white shadow-lg rounded-xl w-44 border border-gray-100 overflow-hidden z-50">
            <button
              onClick={handleLogout}
              className="w-full text-left px-4 py-3 hover:bg-gray-50 text-sm flex items-center gap-2"
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
