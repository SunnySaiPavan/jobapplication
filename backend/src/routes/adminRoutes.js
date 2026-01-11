const express = require("express");
const router = express.Router();
const admin = require("../controllers/adminController");
const { checkAuth } = require("../middleware/authMiddleware");
const { checkAdmin } = require("../middleware/roleMiddleware");

router.get(
  "/jobs/:jobId/applications",
  checkAuth,
  checkAdmin,
  admin.getJobApplications
);

module.exports = router;
