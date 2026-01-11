const express = require("express");
const router = express.Router();
const job = require("../controllers/jobController");
const { checkAuth } = require("../middleware/authMiddleware");
const { checkAdmin } = require("../middleware/roleMiddleware");

router.post("/", checkAuth, checkAdmin, job.createJob);
router.get("/", job.getJobs);
router.get("/:id", job.getJobById);
router.put("/:id", checkAuth, checkAdmin, job.updateJob);
router.delete("/:id", checkAuth, checkAdmin, job.deleteJob);

module.exports = router;
