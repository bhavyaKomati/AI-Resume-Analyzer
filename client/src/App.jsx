import React, { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  const [page, setPage] = useState("login");

  if (page === "login") {
    return (
      <div>
        <Login />

        <div style={{ textAlign: "center", marginTop: "-100px" }}>
          <button
            onClick={() => setPage("register")}
            style={{
              border: "none",
              background: "transparent",
              color: "#2864e8",
              fontWeight: "bold",
              cursor: "pointer",
              fontSize: "16px"
            }}
          >
            Create a new account
          </button>
        </div>
      </div>
    );
  }

  if (page === "register") {
    return (
      <div>
        <Register />

        <div style={{ textAlign: "center", marginTop: "-100px" }}>
          <button
            onClick={() => setPage("login")}
            style={{
              border: "none",
              background: "transparent",
              color: "#2864e8",
              fontWeight: "bold",
              cursor: "pointer",
              fontSize: "16px"
            }}
          >
            Back to Login
          </button>
        </div>
      </div>
    );
  }

  return null;
}

export default App;