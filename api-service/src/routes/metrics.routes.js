const express = require("express");
const {
  getOverviewController,
  getTypeStatsController,
} = require("../controllers/metrics.controller");

const router = express.Router();

router.get("/overview", getOverviewController);
router.get("/types", getTypeStatsController);

module.exports = router;