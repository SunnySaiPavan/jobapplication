import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "../../api/axiosInstance";

export default function JobApplications() {
  const { jobId } = useParams();
  const [applications, setApplications] = useState([]);

  // Load applicants for a job
  useEffect(() => {
    axios
      .get(`/admin/jobs/${jobId}/applications`)
      .then((res) => setApplications(res.data));
  }, [jobId]);

  return (
    <div>
      <h2>Job Applications</h2>

      {applications.length === 0 && <p>No applications yet</p>}

      {applications.map((app, index) => (
        <div
          key={index}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginBottom: "10px"
          }}
        >
          <p><b>Name:</b> {app.name}</p>
          <p><b>Email:</b> {app.email}</p>
          <p><b>Status:</b> {app.status}</p>
        </div>
      ))}
    </div>
  );
}
