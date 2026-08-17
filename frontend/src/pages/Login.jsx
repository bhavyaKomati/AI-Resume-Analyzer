import React, { useState } from "react";

function Login({ onLogin, onRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    // Simple login for our project
    onLogin();
  };

  return (
    <div className="login-page">

      <div className="login-card">

        <div className="login-icon">🤖</div>

        <h1>AI Resume Analyzer</h1>

        <p className="login-subtitle">
          Login to analyze your resume
        </p>

        <form onSubmit={handleLogin}>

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
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">
            Login
          </button>

        </form>

        <p className="register-text">
          Don't have an account?
        </p>

        <button
          className="register-link"
          onClick={onRegister}
        >
          Create Account
        </button>

      </div>

    </div>
  );
}

export default Login;