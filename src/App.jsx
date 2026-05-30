
import { useState } from "react";
import "./App.css";

export default function App() {
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Applied");
  const [jobs, setJobs] = useState([]);

  const addJob = () => {
    if (!company || !role) return alert("Fill all fields");

    const newJob = {
      id: Date.now(),
      company,
      role,
      status,
    };

    setJobs([...jobs, newJob]);
    setCompany("");
    setRole("");
    setStatus("Applied");
  };

  const deleteJob = (id) => {
    setJobs(jobs.filter((job) => job.id !== id));
  };

  return (
    <div className="app-container">
      <h1 className="title">Job Application Tracker</h1>

      <div className="form">
        <input
          type="text"
          placeholder="Company Name"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />

        <input
          type="text"
          placeholder="Job Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />

        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option>Applied</option>
          <option>Interview</option>
          <option>Selected</option>
          <option>Rejected</option>
        </select>

        <button onClick={addJob}>Add Application</button>
      </div>

      <h2 className="subtitle">Total Applications: {jobs.length}</h2>

      <div className="job-list">
        {jobs.map((job) => (
          <div className="card" key={job.id}>
            <h3>{job.company}</h3>
            <p>Role: {job.role}</p>

            <span className={`status ${job.status.toLowerCase()}`}>
              {job.status}
            </span>

            <button className="delete-btn" onClick={() => deleteJob(job.id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}