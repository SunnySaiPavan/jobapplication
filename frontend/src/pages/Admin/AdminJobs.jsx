import { useEffect, useState } from "react";
import axios from "../../api/axiosInstance";
import { Link } from "react-router-dom";

export default function AdminJobs() {
  const [jobs, setJobs] = useState([]);

  const load = () => {
    axios.get("/jobs").then(res => setJobs(res.data));
  };

  useEffect(load, []);

  const remove = async (id) => {
    await axios.delete(`/jobs/${id}`);
    load();
  };

  return (
    <div>
      <h2>Admin Jobs</h2>
      <Link to="/admin/jobs/new">Create Job</Link>

      {jobs.map(j => (
        <div key={j.job_id}>
          {j.title}
          <button onClick={() => remove(j.job_id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
