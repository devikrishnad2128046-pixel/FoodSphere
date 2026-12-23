import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function LoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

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

    if (!validateForm()) {
      return;
    }

    const users = JSON.parse(
      localStorage.getItem("foodsphereUsers") || "[]"
    );

    const user = users.find(
      (item) =>
        item.email.toLowerCase() === email.trim().toLowerCase()
    );

    if (!user) {
      setErrors({
        email: "This email is not registered. Please create an account."
      });
      return;
    }

    if (user.password !== password) {
      setErrors({
        password: "Incorrect password. Please try again."
      });
      return;
    }

    localStorage.setItem(
      "foodsphereLoggedInUser",
      JSON.stringify(user)
    );

    setSuccess("Login successful! Redirecting...");

    setTimeout(() => {
      navigate("/");
    }, 1000);
  };

  return (
    <div className="auth-page">

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap');

        .auth-page {
          min-height: 100vh;
          background: #100c0e;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 35px 20px;
          font-family: 'Poppins', sans-serif;
          position: relative;
          overflow: hidden;
        }

        .auth-page * {
          box-sizing: border-box;
        }

        .auth-glow {
          position: absolute;
          width: 420px;
          height: 420px;
          border-radius: 50%;
          background: rgba(190, 30, 35, 0.19);
          filter: blur(100px);
          animation: glowMove 7s ease-in-out infinite alternate;
          pointer-events: none;
        }

        .auth-glow.one {
          top: -160px;
          left: -130px;
        }

        .auth-glow.two {
          bottom: -180px;
          right: -100px;
          background: rgba(255, 100, 60, 0.12);
        }

        @keyframes glowMove {
          from { transform: translate(0, 0) scale(1); }
          to { transform: translate(70px, 50px) scale(1.2); }
        }

        .auth-card {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 1050px;
          min-height: 630px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          background: rgba(35, 26, 29, 0.88);
          border: 1px solid rgba(255,255,255,0.09);
          border-radius: 26px;
          overflow: hidden;
          box-shadow: 0 30px 100px rgba(0,0,0,0.55);
          animation: cardEnter 0.8s ease both;
          backdrop-filter: blur(20px);
        }

        @keyframes cardEnter {
          from { opacity: 0; transform: translateY(35px) scale(.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        .auth-visual {
          position: relative;
          padding: 55px 45px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          overflow: hidden;
          background: linear-gradient(145deg, rgba(100, 10, 15, .85), rgba(20, 12, 15, .96));
        }

        .auth-visual::before {
          content: "";
          position: absolute;
          width: 350px;
          height: 350px;
          border: 1px solid rgba(255,255,255,.12);
          border-radius: 50%;
          top: 100px;
          left: -100px;
          box-shadow: 0 0 0 35px rgba(255,255,255,.025),
                      0 0 0 70px rgba(255,255,255,.02);
        }

        .visual-content {
          position: relative;
          z-index: 1;
        }

        .visual-logo {
          font-size: 27px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .visual-logo span {
          color: #ff7777;
        }

        .food-icon {
          font-size: 105px;
          margin: 65px 0 25px;
          animation: foodFloat 4s ease-in-out infinite;
          display: inline-block;
          filter: drop-shadow(0 15px 25px rgba(0,0,0,.4));
        }

        @keyframes foodFloat {
          0%,100% { transform: translateY(0) rotate(-4deg); }
          50% { transform: translateY(-15px) rotate(4deg); }
        }

        .visual-title {
          font-size: 34px;
          line-height: 1.3;
          font-weight: 700;
          margin-bottom: 18px;
        }

        .visual-description {
          color: #e0cfd0;
          line-height: 1.9;
          font-size: 14px;
          max-width: 360px;
        }

        .visual-footer {
          position: relative;
          z-index: 1;
          color: #c7aeb0;
          font-size: 12px;
        }

        .auth-form-side {
          padding: 65px 55px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .auth-heading {
          font-size: 31px;
          font-weight: 700;
          margin-bottom: 9px;
        }

        .auth-subtitle {
          color: #a99da0;
          font-size: 13px;
          margin-bottom: 35px;
        }

        .auth-label {
          display: block;
          color: #eee2e3;
          font-size: 12px;
          font-weight: 500;
          margin-bottom: 9px;
        }

        .auth-input {
          width: 100%;
          padding: 15px 16px;
          background: #171214;
          border: 1px solid #443539;
          border-radius: 10px;
          outline: none;
          color: white;
          font-size: 13px;
          transition: .3s;
          margin-bottom: 8px;
        }

        .auth-input:focus {
          border-color: #ef4444;
          box-shadow: 0 0 0 3px rgba(239,68,68,.13);
        }

        .auth-input.input-error {
          border-color: #ff4d5a;
        }

        .auth-input.input-success {
          border-color: #22c55e;
        }

        .field-error {
          color: #ff7777;
          font-size: 11px;
          margin: 0 0 18px;
          animation: errorEnter .25s ease;
        }

        @keyframes errorEnter {
          from { opacity: 0; transform: translateY(-5px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .password-wrap {
          position: relative;
        }

        .password-wrap .auth-input {
          padding-right: 65px;
        }

        .show-pass {
          position: absolute;
          right: 13px;
          top: 14px;
          border: none;
          background: transparent;
          color: #ff8585;
          cursor: pointer;
          font-size: 11px;
        }

        .auth-submit {
          width: 100%;
          padding: 16px;
          border: none;
          border-radius: 10px;
          background: linear-gradient(110deg, #bd252b, #f04444);
          color: white;
          font-weight: 700;
          font-size: 14px;
          cursor: pointer;
          transition: .3s;
          box-shadow: 0 10px 25px rgba(190,30,35,.23);
          margin-top: 8px;
        }

        .auth-submit:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 35px rgba(190,30,35,.4);
        }

        .auth-submit:active {
          transform: scale(.98);
        }

        .auth-submit:disabled {
          opacity: .7;
          cursor: not-allowed;
          transform: none;
        }

        .success-message {
          background: rgba(34,197,94,.12);
          border: 1px solid rgba(34,197,94,.35);
          color: #86efac;
          padding: 12px;
          border-radius: 9px;
          font-size: 12px;
          margin-bottom: 18px;
          animation: errorEnter .3s ease;
        }

        .auth-switch {
          text-align: center;
          color: #aaa0a2;
          font-size: 12px;
          margin-top: 28px;
        }

        .auth-switch a {
          color: #ff7777;
          font-weight: 600;
          text-decoration: none;
        }

        .auth-switch a:hover {
          color: white;
        }

        .auth-back {
          display: block;
          text-align: center;
          color: #897c80;
          text-decoration: none;
          font-size: 12px;
          margin-top: 25px;
        }

        .auth-back:hover {
          color: white;
        }

        @media(max-width: 750px) {
          .auth-card {
            max-width: 470px;
            grid-template-columns: 1fr;
          }

          .auth-visual {
            display: none;
          }

          .auth-form-side {
            padding: 50px 30px;
          }

          .auth-heading {
            font-size: 27px;
          }
        }

        @media(max-width: 400px) {
          .auth-form-side {
            padding: 40px 22px;
          }
        }
      `}</style>

      <div className="auth-glow one"></div>
      <div className="auth-glow two"></div>

      <div className="auth-card">

        <div className="auth-visual">
          <div className="visual-content">

            <div className="visual-logo">
              🍴 Plate<span>well.</span>
            </div>

            <div className="food-icon">🍲</div>

            <h2 className="visual-title">
              Good Food.<br />
              Great Moments.
            </h2>

            <p className="visual-description">
              Discover delicious meals, explore amazing food
              experiences and make every moment special with Platewell.
            </p>

          </div>

          <div className="visual-footer">
            © 2026 Platewell. All rights reserved.
          </div>
        </div>

        <div className="auth-form-side">

          <h1 className="auth-heading">
            Welcome Back!
          </h1>

          <p className="auth-subtitle">
            Sign in to continue your delicious journey.
          </p>

          {success && (
            <div className="success-message">
              ✓ {success}
            </div>
          )}

          <form onSubmit={handleLogin} noValidate>

            <label className="auth-label">
              EMAIL ADDRESS
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              className={`auth-input ${errors.email ? "input-error" : ""}`}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setErrors((prev) => ({ ...prev, email: "" }));
                setSuccess("");
              }}
            />

            {errors.email && (
              <p className="field-error">{errors.email}</p>
            )}

            <label className="auth-label">
              PASSWORD
            </label>

            <div className="password-wrap">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                className={`auth-input ${errors.password ? "input-error" : ""}`}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setErrors((prev) => ({ ...prev, password: "" }));
                  setSuccess("");
                }}
              />

              <button
                type="button"
                className="show-pass"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "HIDE" : "SHOW"}
              </button>
            </div>

            {errors.password && (
              <p className="field-error">{errors.password}</p>
            )}

            <button
              type="submit"
              className="auth-submit"
            >
              Sign In →
            </button>

          </form>

          <p className="auth-switch">
            Don't have an account?{" "}
            <Link to="/register">Create Account</Link>
          </p>

          <Link to="/" className="auth-back">
            ← Back to Homepage
          </Link>

        </div>
      </div>
    </div>
  );
}

export default LoginPage;