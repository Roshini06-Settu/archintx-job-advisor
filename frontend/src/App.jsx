
import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate
} from "react-router-dom";

import "./App.css";
import Apply from "./pages/Apply";
import StaffLogin from "./pages/StaffLogin";
import StaffDashboard from "./pages/StaffDashboard";

function Home() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://archintx-job-advisor.onrender.com/jobs")
      .then((response) => response.json())
      .then((data) => {
        setJobs(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching jobs:", error);
        setLoading(false);
      });
  }, []);

  return (
    <div className="app">

      <nav className="navbar">
        <h2>ArchintX</h2>

        <div>
          <a href="#home">Home</a>
          <a href="#jobs">Jobs</a>
          <a href="#about">About</a>

          <button onClick={() => navigate("/staff-login")}>
            Staff Login
          </button>
        </div>
      </nav>

      <section className="hero" id="home">
        <h1>Find Your Dream Job</h1>

        <p>
          Discover opportunities, improve your skills and build
          your career with ArchintX Job Advisor.
        </p>

        <a href="#jobs" className="explore-btn">
          Explore Jobs
        </a>
      </section>

      <section className="jobs-section" id="jobs">
        <h2>Available Job Opportunities</h2>

        <p>Explore jobs that match your skills and interests.</p>

        {loading ? (
          <p>Loading jobs...</p>
        ) : jobs.length === 0 ? (
          <p>No jobs available currently.</p>
        ) : (
          <div className="jobs-container">

            {jobs.map((job) => (
              <div className="job-card" key={job._id}>

                <h3>{job.title}</h3>

                <p>{job.track}</p>

                <h4>Required Skills</h4>

                <div className="skills">
                  {job.requiredSkills.map((skill, index) => (
                    <span key={index}>{skill}</span>
                  ))}
                </div>

                <button
                  onClick={() =>
                    navigate("/apply", {
                      state: { jobId: job._id }
                    })
                  }
                >
                  Apply Now
                </button>

              </div>
            ))}

          </div>
        )}
      </section>

      <section className="about-section" id="about">
        <h2>About ArchintX</h2>

        <p>
          ArchintX Job Advisor helps students discover job
          opportunities and understand the skills they need
          to improve through resume-based skill matching.
        </p>
      </section>

      <footer>
        <p>© 2026 ArchintX Job Advisor. All rights reserved.</p>
      </footer>

    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/apply" element={<Apply />} />

        <Route path="/staff-login" element={<StaffLogin />} />

        <Route path="/staff-dashboard" element={<StaffDashboard />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
