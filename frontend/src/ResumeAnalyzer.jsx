import { useState } from "react";

function App() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];

    if (selectedFile) {
      setFile(selectedFile);
      setResult(null);
    }
  };

  const analyzeResume = async () => {
    if (!file) {
      alert("Please select your resume PDF first!");
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("resume", file);

      const response = await fetch(
        "http://127.0.0.1:5000/analyze",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Analysis failed");
      }

      setResult(data);
    } catch (error) {
      console.error(error);
      alert("Resume analysis failed. Please check the servers.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">

      {/* Header */}
      <header className="header">
        <div className="logo">
          🤖 AI Resume Analyzer
        </div>

        <div className="header-text">
          Smart Resume Analysis
        </div>
      </header>

      {/* Main */}
      <main className="main">

        <section className="hero">
          <h1>
            Analyze Your Resume with <span>AI</span>
          </h1>

          <p>
            Upload your resume and get an ATS score, skills analysis,
            missing skills and personalized improvement suggestions.
          </p>
        </section>

        {/* Upload Card */}
        <section className="upload-card">

          <div className="upload-icon">
            📄
          </div>

          <h2>Upload Your Resume</h2>

          <p>
            Upload your resume in PDF format
          </p>

          <label className="file-button">
            Choose Resume
            <input
              type="file"
              accept=".pdf"
              onChange={handleFileChange}
            />
          </label>

          {file && (
            <div className="selected-file">
              ✅ {file.name}
            </div>
          )}

          <button
            className="analyze-button"
            onClick={analyzeResume}
            disabled={loading}
          >
            {loading
              ? "⏳ Analyzing Resume..."
              : "🔍 Analyze Resume"}
          </button>

        </section>

        {/* Results */}
        {result && (
          <section className="results">

            <h2>📊 Resume Analysis Result</h2>

            {/* ATS Score */}
            <div className="score-card">

              <div className="score-circle">
                <span>{result.ats_score}%</span>
              </div>

              <div>
                <h3>ATS Score</h3>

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
            <div className="result-grid">

              <div className="result-card skills-card">
                <h3>✅ Skills Found</h3>

                {result.skills_found?.length > 0 ? (
                  <div className="tags">
                    {result.skills_found.map((skill, index) => (
                      <span key={index}>
                        {skill}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p>No skills detected.</p>
                )}
              </div>

              {/* Missing Skills */}
              <div className="result-card missing-card">
                <h3>⚠️ Missing Skills</h3>

                {result.missing_skills?.length > 0 ? (
                  <div className="tags">
                    {result.missing_skills.map(
                      (skill, index) => (
                        <span key={index}>
                          {skill}
                        </span>
                      )
                    )}
                  </div>
                ) : (
                  <p>No major missing skills.</p>
                )}
              </div>

            </div>

            {/* Suggestions */}
            <div className="suggestions-card">

              <h3>💡 Improvement Suggestions</h3>

              <ul>
                {result.suggestions?.map(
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

      {/* Footer */}
      <footer>
        <p>
          AI Resume Analyzer | MERN Stack + Python
        </p>
      </footer>

    </div>
  );
}

export default App;
