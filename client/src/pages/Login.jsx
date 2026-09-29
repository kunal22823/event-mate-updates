import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import { CalendarDays, Eye, EyeOff } from "lucide-react";
import siesBg from "../assets/sies_bg.png";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const user = await login(email, password);

      toast.success(`Welcome back, ${user.name}!`);

      const dashboardMap = {
        student: "/student",
        member: "/member",
        superadmin: "/admin",
      };

      navigate(dashboardMap[user.role] || "/");
    } catch (error) {
      toast.error(error.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center bg-fixed relative px-4"
      style={{
        backgroundImage: `url(${siesBg})`,
      }}
    >
      {/* Background Overlay */}
      <div className="fixed inset-0 bg-white/15 pointer-events-none"></div>

      {/* Login Content */}
      <div className="relative z-10 w-full max-w-md">

        {/* Logo & Heading */}
        <div className="text-center mb-8">

          <Link
            to="/"
            className="inline-flex items-center gap-2 mb-4"
          >
            <CalendarDays
              size={32}
              className="text-primary-600"
            />

            <span className="font-bold text-2xl text-slate-900">
              Event Mate
            </span>
          </Link>

          <h1 className="text-2xl font-bold text-slate-900">
            Welcome back
          </h1>

          <p className="text-slate-600 mt-1">
            Sign in to your account
          </p>
        </div>

        {/* Login Card */}
        <div className="card p-8 bg-white/90 backdrop-blur-md rounded-2xl shadow-xl border border-white/50">

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Email
              </label>

              <input
                type="email"
                className="input-field w-full border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white/95"
                placeholder="yourname.mca25@siescoms.sies.edu.in"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Password
              </label>

              <div className="relative">

                <input
                  type={showPassword ? "text" : "password"}
                  className="input-field w-full border border-slate-300 rounded-lg px-4 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white/95"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>

              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary-600 hover:bg-primary-700 text-white py-2.5 rounded-lg transition disabled:opacity-50"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>

          </form>
        </div>

        {/* Register Link */}
        <p className="text-center text-sm text-slate-600 mt-6">

          Don't have an account?{" "}

          <Link
            to="/register"
            className="text-primary-600 font-medium hover:underline"
          >
            Register
          </Link>

        </p>

      </div>
    </div>
  );
}

