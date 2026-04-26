const express = require("express");
const cors = require("cors");
const { jobQueue } = require("./queue");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "QueueForge API is running",
  });
});

app.post("/jobs", async (req, res) => {
  try {
    const { type, payload } = req.body;

    if (!type || !payload) {
      return res.status(400).json({
        success: false,
        message: "type and payload are required",
      });
    }

    const job = await jobQueue.add(type, payload, {
      attempts: 3,
      backoff: {
        type: "exponential",
        delay: 2000,
      },
      removeOnComplete: false,
      removeOnFail: false,
    });

    return res.status(201).json({
      success: true,
      message: "Job created successfully",
      data: {
        jobId: job.id,
        type: job.name,
        status: "queued",
      },
    });
  } catch (error) {
    console.error("Error creating job:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
});


app.get("/jobs/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const job = await jobQueue.getJob(id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    const state = await job.getState();

    return res.json({
      success: true,
      data: {
        jobId: job.id,
        type: job.name,
        state,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching job" });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`API service running on port ${PORT}`);
});