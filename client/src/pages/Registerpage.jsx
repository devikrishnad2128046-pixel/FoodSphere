
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function RegisterPage() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const passwordStrength =
    password.length === 0
      ? 0
      : password.length < 6
      ? 1
      : password.length < 8
      ? 2
      : /[A-Z]/.test(password) &&
        /[0-9]/.test(password) &&
        /[^A-Za-z0-9]/.test(password)
      ? 4
      : 3;

  const handleRegister = (e) => {
    e.preventDefault();

    setErrors({});
    setSuccess("");

    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = "Please enter your full name";
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!emailPattern.test(email.trim())) {
      newErrors.email = "Enter a valid email address";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password =
        "Password must contain at least 6 characters";
    }

    if (!confirmPassword) {
      newErrors.confirmPassword =
        "Please confirm your password";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword =
        "Passwords do not match";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const users = JSON.parse(
      localStorage.getItem("foodsphereUsers") || "[]"
    );

    const existingUser = users.find(
      (user) =>
        user.email.toLowerCase() ===
        email.trim().toLowerCase()
    );

    if (existingUser) {
      setErrors({
        email: "This email is already registered!",
      });
      return;
    }

    const newUser = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
    };

    users.push(newUser);

    localStorage.setItem(
      "foodsphereUsers",
      JSON.stringify(users)
    );

    setSuccess(
      "Account created successfully! Redirecting to login..."
    );

    setTimeout(() => {
      navigate("/login");
    }, 1200);
  };

  return (
    <main className="relative min-h-screen bg-[#100d10] text-white flex items-center justify-center px-4 py-10 overflow-hidden">

      {/* BACKGROUND GLOW */}

      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 40, 0],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-40 -left-40 w-[450px] h-[450px] rounded-full bg-red-600/20 blur-[130px] pointer-events-none"
      />

      <motion.div
        animate={{
          scale: [1.1, 1, 1.1],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-40 -right-40 w-[450px] h-[450px] rounded-full bg-orange-500/15 blur-[130px] pointer-events-none"
      />

      {/* MAIN CONTAINER */}

      <motion.div
        initial={{
          opacity: 0,
          y: 45,
          scale: 0.96,
        }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        transition={{
          duration: 0.8,
          ease: "easeOut",
        }}
        className="relative z-10 w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 overflow-hidden rounded-[30px] border border-white/10 bg-[#191519]/95 shadow-2xl shadow-black/60"
      >

        {/* LEFT VISUAL SECTION */}

        <div className="relative hidden lg:flex flex-col justify-between min-h-[760px] p-12 overflow-hidden">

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
            <Link
              to="/"
              className="text-3xl font-extrabold tracking-tight"
            >
              🍴 Food<span className="text-[#ff5555]">Sphere</span>
            </Link>
          </div>

          {/* CONTENT */}

          <motion.div
            initial={{
              opacity: 0,
              x: -35,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              delay: 0.4,
              duration: 0.8,
            }}
            className="relative z-10"
          >
            <span className="inline-block px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-xs tracking-[3px] text-red-200 mb-7">
              JOIN FOODSPHERE
            </span>

            <h2 className="text-5xl font-extrabold leading-tight mb-6">
              Start Your
              <br />
              Food Journey.
              <br />
              <span className="text-[#ff7777]">
                Taste Something Great.
              </span>
            </h2>

            <p className="text-gray-200 leading-8 max-w-md">
              Create your account and discover delicious meals,
              explore amazing food experiences and enjoy a smarter
              way to connect with food.
            </p>

            {/* FEATURE TAGS */}

            <div className="flex flex-wrap gap-3 mt-9">
              {[
                "Fresh Food",
                "Easy Ordering",
                "Better Choices",
              ].map((item, index) => (
                <motion.span
                  key={index}
                  initial={{
                    opacity: 0,
                    y: 15,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: 0.7 + index * 0.2,
                  }}
                  className="text-xs text-gray-200 bg-white/10 border border-white/10 rounded-full px-3 py-2 backdrop-blur-md"
                >
                  ✓ {item}
                </motion.span>
              ))}
            </div>
          </motion.div>

          <div className="relative z-10 flex justify-between text-gray-300 text-xs">
            <span>© 2026 FoodSphere</span>
            <span>Good Food. Good Life.</span>
          </div>
        </div>

        {/* RIGHT REGISTER FORM */}

        <div className="flex items-center justify-center p-7 sm:p-12 lg:p-12">

          <div className="w-full max-w-md">

            {/* MOBILE LOGO */}

            <Link
              to="/"
              className="lg:hidden block text-center text-3xl font-extrabold mb-9"
            >
              🍴 Food<span className="text-[#ff5555]">Sphere</span>
            </Link>

            {/* HEADING */}

            <motion.div
              initial={{
                opacity: 0,
                y: 25,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.2,
                duration: 0.7,
              }}
            >
              <span className="text-[#ff6666] text-xs font-bold tracking-[4px]">
                CREATE YOUR ACCOUNT
              </span>

              <h1 className="text-3xl sm:text-4xl font-extrabold mt-4 mb-3">
                Join <span className="text-[#ff5555]">FoodSphere!</span>
              </h1>

              <p className="text-gray-400 text-sm leading-7 mb-8">
                Sign up and discover a world of delicious possibilities.
              </p>
            </motion.div>

            {/* SUCCESS MESSAGE */}

            {success && (
              <motion.div
                initial={{
                  opacity: 0,
                  y: 10,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                className="mb-5 p-4 rounded-xl bg-green-500/10 border border-green-500/30 text-green-400 text-sm"
              >
                ✓ {success}
              </motion.div>
            )}

            {/* REGISTER FORM */}

            <form onSubmit={handleRegister} noValidate>

              {/* NAME */}

              <div className="mb-5">
                <label className="block text-sm font-semibold mb-3 text-gray-200">
                  Full Name
                </label>

                <div className="relative">
                  <span className="absolute left-5 top-1/2 -translate-y-1/2 text-[#ff7777]">
                    👤
                  </span>

                  <input
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setErrors((prev) => ({
                        ...prev,
                        name: "",
                      }));
                      setSuccess("");
                    }}
                    className={`w-full pl-14 pr-5 py-3.5 rounded-xl bg-[#100d10] border ${
                      errors.name
                        ? "border-red-500"
                        : "border-white/10"
                    } text-white text-sm outline-none transition-all duration-300 focus:border-[#ff5555] focus:ring-4 focus:ring-red-500/10`}
                  />
                </div>

                {errors.name && (
                  <p className="text-red-400 text-xs mt-2">
                    {errors.name}
                  </p>
                )}
              </div>

              {/* EMAIL */}

              <div className="mb-5">
                <label className="block text-sm font-semibold mb-3 text-gray-200">
                  Email Address
                </label>

                <div className="relative">
                  <span className="absolute left-5 top-1/2 -translate-y-1/2 text-[#ff7777]">
                    ✉
                  </span>

                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setErrors((prev) => ({
                        ...prev,
                        email: "",
                      }));
                      setSuccess("");
                    }}
                    className={`w-full pl-14 pr-5 py-3.5 rounded-xl bg-[#100d10] border ${
                      errors.email
                        ? "border-red-500"
                        : "border-white/10"
                    } text-white text-sm outline-none transition-all duration-300 focus:border-[#ff5555] focus:ring-4 focus:ring-red-500/10`}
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

                <div className="relative">
                  <span className="absolute left-5 top-1/2 -translate-y-1/2 text-[#ff7777]">
                    🔒
                  </span>

                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Minimum 6 characters"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setErrors((prev) => ({
                        ...prev,
                        password: "",
                      }));
                      setSuccess("");
                    }}
                    className={`w-full pl-14 pr-20 py-3.5 rounded-xl bg-[#100d10] border ${
                      errors.password
                        ? "border-red-500"
                        : "border-white/10"
                    } text-white text-sm outline-none transition-all duration-300 focus:border-[#ff5555] focus:ring-4 focus:ring-red-500/10`}
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                    className="absolute right-5 top-1/2 -translate-y-1/2 text-xs font-bold text-[#ff7777] hover:text-white transition"
                  >
                    {showPassword ? "HIDE" : "SHOW"}
                  </button>
                </div>

                {/* PASSWORD STRENGTH */}

                {password.length > 0 && (
                  <div className="mt-3">
                    <div className="flex gap-1.5">
                      {[1, 2, 3, 4].map((level) => (
                        <div
                          key={level}
                          className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
                            passwordStrength >= level
                              ? passwordStrength === 1
                                ? "bg-red-500"
                                : passwordStrength === 2
                                ? "bg-orange-500"
                                : passwordStrength === 3
                                ? "bg-yellow-400"
                                : "bg-green-500"
                              : "bg-white/10"
                          }`}
                        />
                      ))}
                    </div>

                    <p className="text-xs text-gray-500 mt-2">
                      Password strength:{" "}
                      <span className="text-[#ff7777]">
                        {
                          [
                            "",
                            "Weak",
                            "Fair",
                            "Good",
                            "Strong",
                          ][passwordStrength]
                        }
                      </span>
                    </p>
                  </div>
                )}

                {errors.password && (
                  <p className="text-red-400 text-xs mt-2">
                    {errors.password}
                  </p>
                )}
              </div>

              {/* CONFIRM PASSWORD */}

              <div className="mb-7">
                <label className="block text-sm font-semibold mb-3 text-gray-200">
                  Confirm Password
                </label>

                <div className="relative">
                  <span className="absolute left-5 top-1/2 -translate-y-1/2 text-[#ff7777]">
                    🔐
                  </span>

                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Re-enter your password"
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value);
                      setErrors((prev) => ({
                        ...prev,
                        confirmPassword: "",
                      }));
                      setSuccess("");
                    }}
                    className={`w-full pl-14 pr-20 py-3.5 rounded-xl bg-[#100d10] border ${
                      errors.confirmPassword
                        ? "border-red-500"
                        : "border-white/10"
                    } text-white text-sm outline-none transition-all duration-300 focus:border-[#ff5555] focus:ring-4 focus:ring-red-500/10`}
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                    className="absolute right-5 top-1/2 -translate-y-1/2 text-xs font-bold text-[#ff7777] hover:text-white transition"
                  >
                    {showConfirmPassword ? "HIDE" : "SHOW"}
                  </button>
                </div>

                {errors.confirmPassword && (
                  <p className="text-red-400 text-xs mt-2">
                    {errors.confirmPassword}
                  </p>
                )}
              </div>

              {/* REGISTER BUTTON */}

              <motion.button
                type="submit"
                whileHover={{
                  scale: 1.02,
                  y: -3,
                }}
                whileTap={{
                  scale: 0.97,
                }}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-[#e83d46] to-[#ff6655] text-white font-bold text-sm shadow-lg shadow-red-500/20 hover:shadow-red-500/40 transition-all duration-300"
              >
                Create My Account →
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

            {/* LOGIN LINK */}

            <div className="text-center text-sm text-gray-400">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-[#ff7777] font-bold hover:text-white transition"
              >
                Sign In
              </Link>
            </div>

            {/* HOME LINK */}

            <div className="text-center mt-6">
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

export default RegisterPage;
