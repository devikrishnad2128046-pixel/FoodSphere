
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function LoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!emailPattern.test(email.trim())) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must contain at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setSuccess("");

    if (!validateForm()) return;

    const users = JSON.parse(
      localStorage.getItem("foodsphereUsers") || "[]"
    );

    const user = users.find(
      (item) =>
        item.email.toLowerCase() === email.trim().toLowerCase()
    );

    if (!user) {
      setErrors({
        email: "This email is not registered. Please create an account.",
      });
      return;
    }

    if (user.password !== password) {
      setErrors({
        password: "Incorrect password. Please try again.",
      });
      return;
    }

    setLoading(true);

    localStorage.setItem(
      "foodsphereLoggedInUser",
      JSON.stringify(user)
    );

    if (rememberMe) {
      localStorage.setItem("foodsphereRememberMe", "true");
    } else {
      localStorage.removeItem("foodsphereRememberMe");
    }

    setSuccess("Login successful! Redirecting...");

    setTimeout(() => {
      navigate("/");
    }, 1200);
  };

  return (
    <main className="relative min-h-screen bg-[#100d10] text-white flex items-center justify-center px-4 py-10 overflow-hidden">

      {/* BACKGROUND EFFECTS */}

      <div className="absolute -top-40 -left-40 w-[450px] h-[450px] bg-red-600/20 rounded-full blur-[130px] animate-pulse" />

      <div className="absolute -bottom-40 -right-40 w-[450px] h-[450px] bg-orange-500/15 rounded-full blur-[130px] animate-pulse" />

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-red-500/5" />

      {/* MAIN CONTAINER */}

      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 overflow-hidden rounded-[30px] border border-white/10 bg-[#191519]/95 shadow-2xl shadow-black/60"
      >

        {/* LEFT IMAGE SECTION */}

        <div className="relative hidden lg:flex flex-col justify-between min-h-[720px] p-12 overflow-hidden">

          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 hover:scale-110"
            style={{
              backgroundImage: "url('/images/hero-food.jpg')",
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/45 to-[#160d10]/95" />

          <div className="absolute inset-0 bg-gradient-to-r from-red-950/30 to-transparent" />

          {/* LOGO */}

          <div className="relative z-10">
            <Link to="/" className="text-3xl font-extrabold tracking-tight">
              🍴 Food<span className="text-[#ff5555]">Sphere</span>
            </Link>
          </div>

          {/* CONTENT */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="relative z-10"
          >
            <span className="inline-block px-5 py-3 rounded-full bg-white/10 border border-white/20 backdrop-blur-xl text-xs tracking-[3px] text-red-200 mb-7">
              WELCOME TO FOODSPHERE
            </span>

            <h2 className="text-5xl font-extrabold leading-tight mb-6">
              Good Food.
              <br />
              Great Moments.
              <br />
              <span className="text-[#ff7777]">
                Better Living.
              </span>
            </h2>

            <p className="text-gray-200 leading-8 max-w-md text-base">
              Discover delicious meals, explore amazing food experiences
              and enjoy a smarter way to order your favourite food.
            </p>

            <div className="flex gap-3 mt-9">
              <div className="w-12 h-1 rounded-full bg-[#ff5555]" />
              <div className="w-5 h-1 rounded-full bg-white/40" />
              <div className="w-5 h-1 rounded-full bg-white/40" />
            </div>
          </motion.div>

          <div className="relative z-10 flex items-center justify-between text-gray-300 text-xs">
            <span>© 2026 FoodSphere</span>
            <span>Good Food. Good Life.</span>
          </div>
        </div>

        {/* RIGHT LOGIN SECTION */}

        <div className="flex items-center justify-center p-7 sm:p-12 lg:p-14">

          <div className="w-full max-w-md">

            {/* MOBILE LOGO */}

            <Link
              to="/"
              className="lg:hidden block text-center text-3xl font-extrabold mb-12"
            >
              🍴 Food<span className="text-[#ff5555]">Sphere</span>
            </Link>

            {/* HEADING */}

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
            >
              <span className="text-[#ff6666] text-xs font-bold tracking-[4px]">
                YOUR ACCOUNT
              </span>

              <h1 className="text-4xl sm:text-5xl font-extrabold mt-4 mb-4">
                Welcome <span className="text-[#ff5555]">Back!</span>
              </h1>

              <p className="text-gray-400 text-sm leading-7 mb-9">
                Sign in to continue your delicious journey with FoodSphere.
              </p>
            </motion.div>

            {/* SUCCESS MESSAGE */}

            {success && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-4 rounded-xl bg-green-500/10 border border-green-500/30 text-green-400 text-sm"
              >
                ✓ {success}
              </motion.div>
            )}

            {/* LOGIN FORM */}

            <form onSubmit={handleLogin} noValidate>

              {/* EMAIL */}

              <div className="mb-6">
                <label className="block text-sm font-semibold mb-3 text-gray-200">
                  Email Address
                </label>

                <div className="relative group">
                  <span className="absolute left-5 top-1/2 -translate-y-1/2 text-[#ff7777] text-lg">
                    ✉
                  </span>

                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setErrors((prev) => ({ ...prev, email: "" }));
                      setSuccess("");
                    }}
                    className={`w-full pl-14 pr-5 py-4 rounded-xl bg-[#100d10] border ${
                      errors.email
                        ? "border-red-500"
                        : "border-white/10"
                    } text-white text-sm outline-none transition-all duration-300 focus:border-[#ff5555] focus:ring-4 focus:ring-red-500/10 group-hover:border-white/20`}
                  />
                </div>

                {errors.email && (
                  <p className="text-red-400 text-xs mt-2">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* PASSWORD */}

              <div className="mb-5">
                <label className="block text-sm font-semibold mb-3 text-gray-200">
                  Password
                </label>

                <div className="relative group">

                  <span className="absolute left-5 top-1/2 -translate-y-1/2 text-[#ff7777] text-lg">
                    🔒
                  </span>

                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setErrors((prev) => ({ ...prev, password: "" }));
                      setSuccess("");
                    }}
                    className={`w-full pl-14 pr-20 py-4 rounded-xl bg-[#100d10] border ${
                      errors.password
                        ? "border-red-500"
                        : "border-white/10"
                    } text-white text-sm outline-none transition-all duration-300 focus:border-[#ff5555] focus:ring-4 focus:ring-red-500/10 group-hover:border-white/20`}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-5 top-1/2 -translate-y-1/2 text-xs font-bold text-[#ff7777] hover:text-white transition"
                  >
                    {showPassword ? "HIDE" : "SHOW"}
                  </button>

                </div>

                {errors.password && (
                  <p className="text-red-400 text-xs mt-2">
                    {errors.password}
                  </p>
                )}
              </div>

              {/* REMEMBER ME */}

              <div className="flex items-center justify-between gap-3 mb-7">

                <label className="flex items-center gap-2 text-gray-400 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="accent-[#ff5555] w-4 h-4 cursor-pointer"
                  />
                  Remember Me
                </label>

                <Link
                  to="/forgot-password"
                  className="text-[#ff7777] text-sm hover:text-white transition"
                >
                  Forgot Password?
                </Link>

              </div>

              {/* LOGIN BUTTON */}

              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: loading ? 1 : 1.02, y: loading ? 0 : -3 }}
                whileTap={{ scale: 0.97 }}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-[#e83d46] to-[#ff6655] text-white font-bold text-sm shadow-lg shadow-red-500/20 hover:shadow-red-500/40 transition-all duration-300 disabled:opacity-60"
              >
                {loading ? "Signing In..." : "Sign In →"}
              </motion.button>

            </form>

            {/* DIVIDER */}

            <div className="flex items-center gap-4 my-8">
              <div className="flex-1 h-px bg-white/10" />
              <span className="text-gray-500 text-xs">
                FOODSPHERE
              </span>
              <div className="flex-1 h-px bg-white/10" />
            </div>

            {/* REGISTER LINK */}

            <div className="text-center text-sm text-gray-400">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="text-[#ff7777] font-bold hover:text-white transition"
              >
                Create Account
              </Link>
            </div>

            {/* BACK HOME */}

            <div className="text-center mt-7">
              <Link
                to="/"
                className="text-gray-500 text-xs hover:text-white transition"
              >
                ← Back to Homepage
              </Link>
            </div>

          </div>
        </div>

      </motion.div>
    </main>
  );
}

export default LoginPage;
