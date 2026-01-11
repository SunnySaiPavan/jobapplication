import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "../../api/axiosInstance";

export default function JobDetails() {
  const { id } = useParams();
  const [job, setJob] = useState(null);

  useEffect(() => {
    axios.get(`/jobs/${id}`).then(res => setJob(res.data));
  }, [id]);

  if (!job) return null;

  return (
    <div>
      <h2>{job.title}</h2>
      <p>{job.description}</p>
      <button onClick={() => axios.post(`/applications/${job.job_id}`)}>Apply</button>
      <button onClick={() => axios.post(`/favourites/${job.job_id}`)}>Save</button>
    </div>
  );
}
