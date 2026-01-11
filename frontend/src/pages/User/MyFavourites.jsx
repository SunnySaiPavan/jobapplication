import { useEffect, useState } from "react";
import axios from "../../api/axiosInstance";

export default function MyFavourites() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    axios.get("/favourites/my").then(res => setJobs(res.data));
  }, []);

  return (
    <div>
      <h2>Saved Jobs</h2>
      {jobs.map(j => <p key={j.job_id}>{j.title}</p>)}
    </div>
  );
}
