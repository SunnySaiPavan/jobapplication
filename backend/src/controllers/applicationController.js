const pool = require("../config/db");

exports.applyJob = async (req, res) => {
  try {
    await pool.query(
      "INSERT INTO applications(user_id,job_id) VALUES($1,$2)",
      [req.user.user_id, req.params.jobId]
    );
    res.json({ message: "Applied" });
  } catch {
    res.status(400).json({ message: "Already applied" });
  }
};

exports.myApplications = async (req, res) => {
  const data = await pool.query(
    `SELECT jobs.*, applications.status
     FROM applications
     JOIN jobs ON applications.job_id = jobs.job_id
     WHERE applications.user_id=$1`,
    [req.user.user_id]
  );
  res.json(data.rows);
};
