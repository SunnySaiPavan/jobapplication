export default function JobCard({ job, onApply, onSave }) {
  return (
    <div style={{ border: "1px solid #ccc", margin: 10, padding: 10 }}>
      <h3>{job.title}</h3>
      <p>{job.location}</p>
      <p>{job.job_type}</p>

      <button onClick={() => onApply(job.job_id)}>Apply</button>
      <button onClick={() => onSave(job.job_id)}>Save</button>
    </div>
  );
}
