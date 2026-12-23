
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./StaffDashboard.css";

function StaffDashboard() {
  const [applications, setApplications] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [message, setMessage] = useState("");
  const [title, setTitle] = useState("");
  const [track, setTrack] = useState("");
  const [skills, setSkills] = useState("");
  const [editId, setEditId] = useState(null);

  const navigate = useNavigate();
  const token = localStorage.getItem("staffToken");

  const loadData = async () => {
    try {
      const [appResponse, jobResponse] = await Promise.all([
        fetch("https://archintx-job-advisor.onrender.com/admin/applications", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }),
        fetch("https://archintx-job-advisor.onrender.com/admin/jobs/all", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
      ]);

      if (!appResponse.ok || !jobResponse.ok) {
        throw new Error("Unable to load dashboard data");
      }

      setApplications(await appResponse.json());
      setJobs(await jobResponse.json());

    } catch (error) {
      setMessage(error.message);
    }
  };

  useEffect(() => {
    if (!token) {
      navigate("/staff-login");
      return;
    }

    loadData();
  }, [navigate]);

  const handleSaveJob = async (e) => {
    e.preventDefault();
    setMessage("");

    const jobData = {
      title,
      track,
      requiredSkills: skills.split(",").map(s => s.trim()).filter(Boolean)
    };

    try {
      const response = await fetch(
        editId
          ? `https://archintx-job-advisor.onrender.com/jobs/${editId}`
          : "https://archintx-job-advisor.onrender.com/jobs",
        {
          method: editId ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(jobData)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save job");
      }

      setTitle("");
      setTrack("");
      setSkills("");
      setEditId(null);

      setMessage(editId ? "Job updated successfully!" : "Job added successfully!");

      await loadData();

    } catch (error) {
      setMessage(error.message);
    }
  };

  const handleEdit = (job) => {
    setEditId(job._id);
    setTitle(job.title);
    setTrack(job.track);
    setSkills(job.requiredSkills.join(", "));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCloseJob = async (jobId) => {
    const confirmClose = window.confirm(
      "Are you sure you want to close this job?"
    );

    if (!confirmClose) return;

    try {
      const response = await fetch(
        `https://archintx-job-advisor.onrender.com/jobs/${jobId}/close`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to close job");
      }

      setMessage("Job closed successfully!");
      await loadData();

    } catch (error) {
      setMessage(error.message);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("staffToken");
    navigate("/staff-login");
  };

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <h1>ArchintX Staff Dashboard</h1>
        <button onClick={handleLogout}>Logout</button>
      </header>

      <main className="dashboard-content">
        <h2>{editId ? "Edit Job" : "Add New Job"}</h2>

        <form className="job-form" onSubmit={handleSaveJob}>
          <input
            type="text"
            placeholder="Job Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Job Track"
            value={track}
            onChange={(e) => setTrack(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Required Skills (Python, SQL, Git)"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            required
          />

          <button type="submit">
            {editId ? "Update Job" : "Add Job"}
          </button>

          {editId && (
            <button
              type="button"
              onClick={() => {
                setEditId(null);
                setTitle("");
                setTrack("");
                setSkills("");
              }}
            >
              Cancel Edit
            </button>
          )}
        </form>

        {message && <p>{message}</p>}

        <h2>All Jobs</h2>

        <div className="applications-container">
          {jobs.map((job) => (
            <div className="application-card" key={job._id}>
              <h3>{job.title}</h3>
              <p>Track: {job.track}</p>
              <p>Skills: {job.requiredSkills.join(", ")}</p>

              <p>
                Status: {job.isOpen ? "Open" : "Closed"}
              </p>

              <button
                onClick={() => handleEdit(job)}
                disabled={!job.isOpen}
              >
                Edit Job
              </button>

              {job.isOpen && (
                <button onClick={() => handleCloseJob(job._id)}>
                  Close Job
                </button>
              )}
            </div>
          ))}
        </div>

        <h2>Submitted Applications</h2>

        <div className="applications-container">
          {applications.map((application) => (
            <div className="application-card" key={application._id}>
              <h3>{application.name}</h3>
              <p>Email: {application.email}</p>
              <p>Job: {application.jobId?.title || "Unknown"}</p>

              <h2>{application.matchScore}% Match</h2>

              <h4>Matched Skills</h4>
              <p>{application.matchedSkills.join(", ") || "None"}</p>

              <h4>Missing Skills</h4>
              <p>{application.missingSkills.join(", ") || "None"}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default StaffDashboard;
