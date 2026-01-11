import { useState } from "react";
import axios from "../../api/axiosInstance";
import { useNavigate } from "react-router-dom";

export default function JobForm() {
  const [job, setJob] = useState({
    title: "", description: "", location: "", job_type: ""
  });
  const navigate = useNavigate();

  const submit = async () => {
    await axios.post("/jobs", job);
    navigate("/admin/jobs");
  };

  return (
    <div>
      <h2>Create Job</h2>
      <input placeholder="Title" onChange={e => setJob({ ...job, title: e.target.value })} />
      <textarea placeholder="Description"
        onChange={e => setJob({ ...job, description: e.target.value })} />
      <input placeholder="Location"
        onChange={e => setJob({ ...job, location: e.target.value })} />
      <input placeholder="Job Type"
        onChange={e => setJob({ ...job, job_type: e.target.value })} />
      <button onClick={submit}>Save</button>
    </div>
  );
}
