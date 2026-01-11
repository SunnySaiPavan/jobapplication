const pool = require("../config/db");

exports.saveJob = async (req, res) => {
  try {
    await pool.query(
      "INSERT INTO favourites(user_id,job_id) VALUES($1,$2)",
      [req.user.user_id, req.params.jobId]
    );
    res.json({ message: "Saved" });
  } catch {
    res.status(400).json({ message: "Already saved" });
  }
};

exports.removeJob = async (req, res) => {
  await pool.query(
    "DELETE FROM favourites WHERE user_id=$1 AND job_id=$2",
    [req.user.user_id, req.params.jobId]
  );
  res.json({ message: "Removed" });
};

exports.myFavourites = async (req, res) => {
  const data = await pool.query(
    `SELECT jobs.* FROM favourites
     JOIN jobs ON favourites.job_id = jobs.job_id
     WHERE favourites.user_id=$1`,
    [req.user.user_id]
  );
  res.json(data.rows);
};
