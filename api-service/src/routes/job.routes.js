const express = require("express");
const {
  createJobController,
  getJobController,
  getAllJobsController,
  retryJobController,
} = require("../controllers/job.controller");

const router = express.Router();

router.post("/", createJobController);
router.get("/", getAllJobsController);
router.get("/:id", getJobController);
router.post("/:id/retry", retryJobController);

module.exports = router;