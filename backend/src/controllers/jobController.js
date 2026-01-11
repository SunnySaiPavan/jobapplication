const pool = require("../config/db");

exports.createJob = async (req, res) => {
  const { title, description, location, job_type } = req.body;
  await pool.query(
    "INSERT INTO jobs(title,description,location,job_type,created_by) VALUES($1,$2,$3,$4,$5)",
    [title, description, location, job_type, req.user.user_id]
  );
  res.json({ message: "Job created" });
};

exports.getJobs = async (req, res) => {
  const jobs = await pool.query("SELECT * FROM jobs ORDER BY created_at DESC");
  res.json(jobs.rows);
};

exports.getJobById = async (req, res) => {
  const job = await pool.query("SELECT * FROM jobs WHERE job_id=$1", [
    req.params.id
  ]);
  res.json(job.rows[0]);
};

exports.updateJob = async (req, res) => {
  const { title, description, location, job_type } = req.body;
  await pool.query(
    "UPDATE jobs SET title=$1,description=$2,location=$3,job_type=$4 WHERE job_id=$5",
    [title, description, location, job_type, req.params.id]
  );
  res.json({ message: "Updated" });
};

exports.deleteJob = async (req, res) => {
  await pool.query("DELETE FROM jobs WHERE job_id=$1", [req.params.id]);
  res.json({ message: "Deleted" });
};
