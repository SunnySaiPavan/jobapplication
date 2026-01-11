const express = require("express");
const router = express.Router();
const fav = require("../controllers/favouriteController");
const { checkAuth } = require("../middleware/authMiddleware");
const { checkCandidate } = require("../middleware/roleMiddleware");

router.post("/:jobId", checkAuth, checkCandidate, fav.saveJob);
router.delete("/:jobId", checkAuth, checkCandidate, fav.removeJob);
router.get("/my", checkAuth, checkCandidate, fav.myFavourites);

module.exports = router;
