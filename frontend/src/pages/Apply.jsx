
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Apply.css";

function Apply() {
  const location = useLocation();
  const navigate = useNavigate();

  const [jobs, setJobs] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [resumeText, setResumeText] = useState("");
  const [jobId, setJobId] = useState(location.state?.jobId || "");
  const [message, setMessage] = useState("");
  const [result, setResult] = useState(null);

  useEffect(() => {
    fetch("https://archintx-job-advisor.onrender.com/jobs")
      .then((res) => res.json())
      .then((data) => setJobs(data))
      .catch((error) => console.error(error));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setResult(null);

    try {
      const response = await fetch("https://archintx-job-advisor.onrender.com/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, resumeText, jobId }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Application failed");
      }

      setResult(data.application);
      setMessage("Application submitted successfully!");
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="apply-page">
      <div className="apply-card">
        <button type="button" onClick={() => navigate("/")}>
          Back to Home
        </button>

        <h1>Job Application</h1>
        <p>Submit your details and check your skill match.</p>

        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Select Job</label>
          <select
            value={jobId}
            onChange={(e) => setJobId(e.target.value)}
            required
          >
            <option value="">Choose a job</option>
            {jobs.map((job) => (
              <option key={job._id} value={job._id}>
                {job.title}
              </option>
            ))}
          </select>

          <label>Resume Text</label>
          <textarea
            placeholder="Enter your skills, education and experience..."
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            rows="7"
            required
          />

          <button type="submit">Submit Application</button>
        </form>

        {message && <p className="message">{message}</p>}

        {result && (
          <div className="result">
            <h2>Your Skill Match Result</h2>
            <h1>{result.matchScore}%</h1>

            <h3>Matched Skills</h3>
            <p>{result.matchedSkills.join(", ") || "None"}</p>

            <h3>Missing Skills</h3>
            <p>{result.missingSkills.join(", ") || "None"}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Apply;
