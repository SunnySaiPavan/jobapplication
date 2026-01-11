import { useEffect, useState } from "react";
import axios from "../../api/axiosInstance";

export default function MyApplications() {
  const [apps, setApps] = useState([]);

  useEffect(() => {
    axios.get("/applications/my").then(res => setApps(res.data));
  }, []);

  return (
    <div>
      <h2>My Applications</h2>
      {apps.map(a => (
        <p key={a.job_id}>{a.title} - {a.status}</p>
      ))}
    </div>
  );
}
