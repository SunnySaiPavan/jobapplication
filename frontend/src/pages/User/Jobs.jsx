import { useEffect, useState } from "react";
import axios from "../../api/axiosInstance";
import JobCard from "../../components/JobCard";

const Jobs = () => {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await axios.get("/jobs");
        console.log("API response:", res.data); // 👈 IMPORTANT
        setJobs(res.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchJobs();
  }, []);

  return (
    <div>
      <h1>Jobs</h1>

      {jobs.length === 0 ? (
        <p>No jobs found</p>
      ) : (
        jobs.map((job) => (
          <JobCard key={job._id} job={job} />
        ))
      )}
    </div>
  );
};

export default Jobs;
