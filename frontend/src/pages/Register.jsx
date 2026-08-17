import React, { useState } from "react";

function Register({ onRegister, onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();

    if (!email || !password || !confirmPassword) {
      alert("Please fill all fields");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    alert("Registration successful!");

    onRegister();
  };

  return (
    <div className="login-page">

      <div className="login-card">

        <div className="login-icon">🤖</div>

        <h1>Create Account</h1>

        <p className="login-subtitle">
          Register for AI Resume Analyzer
        </p>

        <form onSubmit={handleRegister}>

          <label>Email</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Password</label>

          <input
            type="password"
            placeholder="Create password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <label>Confirm Password</label>

          <input
            type="password"
            placeholder="Confirm password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          <button type="submit">
            Register
          </button>

        </form>

        <p className="register-text">
          Already have an account?
        </p>

        <button
          className="register-link"
          onClick={onLogin}
        >
          Login
        </button>

      </div>

    </div>
  );
}

export default Register;