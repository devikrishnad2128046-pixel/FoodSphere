import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function RegisterPage() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleRegister = (e) => {
    e.preventDefault();

    if (password.length < 6) {
      alert("Password must contain at least 6 characters!");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    const users = JSON.parse(
      localStorage.getItem("foodsphereUsers") || "[]"
    );

    const existingUser = users.find(
      (user) => user.email === email
    );

    if (existingUser) {
      alert("This email is already registered!");
      return;
    }

    const newUser = {
      name,
      email,
      password,
    };

    users.push(newUser);

    localStorage.setItem(
      "foodsphereUsers",
      JSON.stringify(users)
    );

    alert("Account created successfully!");

    navigate("/login");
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
          min-height: 680px;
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
          font-size: 100px;
          margin: 55px 0 20px;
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
          padding: 48px 55px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .auth-heading {
          font-size: 30px;
          font-weight: 700;
          margin-bottom: 9px;
        }

        .auth-subtitle {
          color: #a99da0;
          font-size: 13px;
          margin-bottom: 25px;
        }

        .auth-label {
          display: block;
          color: #eee2e3;
          font-size: 12px;
          font-weight: 500;
          margin-bottom: 8px;
        }

        .auth-input {
          width: 100%;
          padding: 13px 15px;
          background: #171214;
          border: 1px solid #443539;
          border-radius: 10px;
          outline: none;
          color: white;
          font-size: 13px;
          transition: .3s;
          margin-bottom: 16px;
        }

        .auth-input:focus {
          border-color: #ef4444;
          box-shadow: 0 0 0 3px rgba(239,68,68,.13);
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
          top: 12px;
          border: none;
          background: transparent;
          color: #ff8585;
          cursor: pointer;
          font-size: 11px;
        }

        .auth-submit {
          width: 100%;
          padding: 15px;
          border: none;
          border-radius: 10px;
          background: linear-gradient(110deg, #bd252b, #f04444);
          color: white;
          font-weight: 700;
          font-size: 14px;
          cursor: pointer;
          transition: .3s;
          box-shadow: 0 10px 25px rgba(190,30,35,.23);
          margin-top: 7px;
        }

        .auth-submit:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 35px rgba(190,30,35,.4);
        }

        .auth-submit:active {
          transform: scale(.98);
        }

        .auth-switch {
          text-align: center;
          color: #aaa0a2;
          font-size: 12px;
          margin-top: 22px;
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
          margin-top: 20px;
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
            padding: 45px 30px;
          }

          .auth-heading {
            font-size: 27px;
          }
        }

        @media(max-width: 400px) {
          .auth-form-side {
            padding: 38px 22px;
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

            <div className="food-icon">🥗</div>

            <h2 className="visual-title">
              Start Your<br />
              Food Journey.
            </h2>

            <p className="visual-description">
              Create your account and discover a world of
              delicious food, wonderful experiences and
              unforgettable moments.
            </p>

          </div>

          <div className="visual-footer">
            © 2026 Platewell. All rights reserved.
          </div>
        </div>

        <div className="auth-form-side">

          <h1 className="auth-heading">
            Create Account
          </h1>

          <p className="auth-subtitle">
            Join Platewell and enjoy something delicious.
          </p>

          <form onSubmit={handleRegister}>

            <label className="auth-label">
              FULL NAME
            </label>

            <input
              type="text"
              placeholder="Enter your full name"
              className="auth-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <label className="auth-label">
              EMAIL ADDRESS
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              className="auth-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label className="auth-label">
              PASSWORD
            </label>

            <div className="password-wrap">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Minimum 6 characters"
                className="auth-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                className="show-pass"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "HIDE" : "SHOW"}
              </button>
            </div>

            <label className="auth-label">
              CONFIRM PASSWORD
            </label>

            <input
              type="password"
              placeholder="Re-enter your password"
              className="auth-input"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />

            <button type="submit" className="auth-submit">
              Create My Account →
            </button>

          </form>

          <p className="auth-switch">
            Already have an account?{" "}
            <Link to="/login">Sign In</Link>
          </p>

          <Link to="/" className="auth-back">
            ← Back to Homepage
          </Link>

        </div>
      </div>
    </div>
  );
}

export default RegisterPage;