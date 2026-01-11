const pool = require("../config/db");

exports.getJobApplications = async (req, res) => {
  const apps = await pool.query(
    `SELECT users.name, users.email, applications.status
     FROM applications
     JOIN users ON applications.user_id = users.user_id
     WHERE applications.job_id=$1`,
    [req.params.jobId]
  );
  res.json(apps.rows);
};
