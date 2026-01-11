const express = require("express");
const router = express.Router();
const appCtrl = require("../controllers/applicationController");
const { checkAuth } = require("../middleware/authMiddleware");
const { checkCandidate } = require("../middleware/roleMiddleware");

router.post("/:jobId", checkAuth, checkCandidate, appCtrl.applyJob);
router.get("/my", checkAuth, checkCandidate, appCtrl.myApplications);

module.exports = router;
