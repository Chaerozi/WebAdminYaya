import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginAdmin } from "../service/auth";
import Logo from "../assets/Logo.jpg";

const AdminLogin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await loginAdmin(email, password);
      navigate("/admin/dashboard");
    } catch (err) {
      setError("Invalid admin credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#faf7f0] to-white px-4">
      <div className="w-full max-w-md bg-white rounded-2xl
        shadow-[0_25px_80px_-20px_rgba(0,0,0,0.18)]
        p-10">

        {/* LOGO */}
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 rounded-full bg-white shadow-md flex items-center justify-center">
            <img
              src={Logo}
              alt="Khadijah Islamic Preschool"
              className="w-14 h-14 object-contain"
            />
          </div>
        </div>

        {/* HEADER */}
        <h1 className="text-center text-[26px] font-bold tracking-tight">
          Khadijah Islamic Preschool
        </h1>
        <p className="text-center text-gray-500 text-sm tracking-wide mb-8">
          Admin Registration Portal
        </p>

        <h2 className="text-lg font-semibold mb-1">
          Welcome Back
        </h2>
        <p className="text-sm text-gray-500 mb-6">
          Please enter your admin credentials to continue.
        </p>

        {/* ERROR */}
        {error && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium mb-1">
              Admin Email
            </label>
            <input
              type="email"
              placeholder="admin@khadijah.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-xl border px-4 py-3 text-sm
                transition-all duration-200
                focus:border-yellow-400 focus:ring-4 focus:ring-yellow-100
                hover:border-gray-300 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full rounded-xl border px-4 py-3 text-sm
                transition-all duration-200
                focus:border-yellow-400 focus:ring-4 focus:ring-yellow-100
                hover:border-gray-300 outline-none"
            />
            <p className="text-xs text-gray-400 mt-1">
              🔒 Secure login powered by Supabase
            </p>
          </div>

          <div className="flex items-center justify-between text-sm text-gray-600">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="rounded" />
              Remember me
            </label>
            <span className="text-yellow-500 hover:underline cursor-pointer">
              Forgot Password?
            </span>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full rounded-xl py-3 font-semibold transition-all duration-200
              ${
                loading
                  ? "bg-yellow-300 cursor-not-allowed"
                  : "bg-yellow-400 hover:bg-yellow-500 hover:-translate-y-[1px] hover:shadow-xl active:translate-y-0"
              }`}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                Signing in...
              </span>
            ) : (
              "Login →"
            )}
          </button>
        </form>

        {/* FOOTER */}
        <div className="mt-8 text-center text-xs text-gray-400 tracking-wide">
          INTERNAL ADMINISTRATOR ACCESS ONLY
          <div className="mt-1">
            © 2024 Khadijah Islamic Preschool · v1.0.5
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
