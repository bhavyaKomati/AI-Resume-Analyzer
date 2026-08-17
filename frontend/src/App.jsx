import React, { useState } from "react";
import "./App.css";

import Login from "./pages/Login";
import Register from "./pages/Register";

function ResumeAnalyzer() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];

    if (selectedFile) {
      setFile(selectedFile);
      setResult(null);
      setError("");
    }
  };

  const analyzeResume = async () => {
    if (!file) {
      setError("Please select a resume first.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("resume", file);

      const response = await fetch(
        "http://127.0.0.1:8000/analyze",
        {
          method: "POST",
          body: formData,
        }
      );

      if (!response.ok) {
        throw new Error("Analysis failed");
      }

      const data = await response.json();

      setResult(data);
    } catch (error) {
      console.error(error);

      setError(
        "Resume analysis failed. Please make sure Python server is running."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">

      {/* Navbar */}
      <header className="navbar">
        <div className="logo">
          🤖 AI Resume Analyzer
        </div>

        <div className="nav-text">
          Smart Resume Analysis
        </div>
      </header>

      {/* Main */}
      <main className="container">

        <section className="hero">
          <h1>
            Analyze Your Resume with <span>AI</span>
          </h1>

          <p>
            Upload your resume and get an ATS score, skills analysis,
            missing skills and personalized improvement suggestions.
          </p>
        </section>

        {/* Upload */}
        <section className="upload-card">

          <div className="upload-icon">
            📄
          </div>

          <h2>Upload Your Resume</h2>

          <p>Upload your resume in PDF format</p>

          <label className="choose-btn">
            Choose Resume

            <input
              type="file"
              accept=".pdf"
              onChange={handleFileChange}
              hidden
            />
          </label>

          {file && (
            <div className="selected-file">
              ✅ {file.name}
            </div>
          )}

          <button
            className="analyze-btn"
            onClick={analyzeResume}
            disabled={loading}
          >
            {loading
              ? "⏳ Analyzing..."
              : "🔍 Analyze Resume"}
          </button>

          {error && (
            <p className="error-message">
              {error}
            </p>
          )}

        </section>

        {/* Result */}
        {result && (
          <section className="results">

            <h2 className="result-title">
              📊 Resume Analysis Result
            </h2>

            {/* ATS Score */}
            <div className="score-card">

              <div className="score-circle">
                {result.ats_score}%
              </div>

              <div className="score-info">

                <h2>ATS Score</h2>

                <p>
                  Your resume compatibility score
                </p>

                <strong>
                  {result.ats_score >= 80
                    ? "Excellent Resume! 🎉"
                    : result.ats_score >= 60
                    ? "Good Resume 👍"
                    : "Needs Improvement 💡"}
                </strong>

              </div>

            </div>

            {/* Skills */}
            <div className="skills-section">

              <div className="skills-card">

                <h2>
                  ✅ Skills Found
                </h2>

                <div className="skill-list">

                  {Array.isArray(result.skills_found) &&
                    result.skills_found.map(
                      (skill, index) => (
                        <span
                          className="skill-tag"
                          key={index}
                        >
                          {skill}
                        </span>
                      )
                    )}

                </div>

              </div>

              {/* Missing Skills */}
              <div className="missing-card">

                <h2>
                  ⚠️ Missing Skills
                </h2>

                <div className="missing-list">

                  {Array.isArray(result.missing_skills) &&
                    result.missing_skills.map(
                      (skill, index) => (
                        <span
                          className="missing-tag"
                          key={index}
                        >
                          {skill}
                        </span>
                      )
                    )}

                </div>

              </div>

            </div>

            {/* Suggestions */}
            <div className="suggestions-card">

              <h2>
                💡 Improvement Suggestions
              </h2>

              <ul>

                {Array.isArray(result.suggestions) &&
                  result.suggestions.map(
                    (suggestion, index) => (
                      <li key={index}>
                        {suggestion}
                      </li>
                    )
                  )}

              </ul>

            </div>

          </section>
        )}

      </main>

      <footer>
        AI Resume Analyzer | MERN Stack + Python
      </footer>

    </div>
  );
}


function App() {

  const [page, setPage] = useState("login");

  return (
    <>
      {page === "login" && (
        <Login
          onLogin={() => setPage("analyzer")}
          onRegister={() => setPage("register")}
        />
      )}

      {page === "register" && (
        <Register
          onRegister={() => setPage("login")}
          onLogin={() => setPage("login")}
        />
      )}

      {page === "analyzer" && (
        <ResumeAnalyzer />
      )}
    </>
  );
}

export default App;