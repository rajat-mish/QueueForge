const {
  createJob,
  getJobById,
  getAllJobs,
  retryJobById,
} = require("../services/job.service");

const createJobController = async (req, res) => {
  try {
    const { type, payload } = req.body;

    if (!type || !payload) {
      return res.status(400).json({
        success: false,
        message: "type and payload are required",
      });
    }

    const job = await createJob({ type, payload });

    return res.status(201).json({
      success: true,
      message: "Job created successfully",
      data: {
        jobId: job._id,
        bullJobId: job.bullJobId,
        type: job.type,
        status: job.status,
        createdAt: job.createdAt,
      },
    });
  } catch (error) {
    console.error("Create job error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const getJobController = async (req, res) => {
  try {
    const { id } = req.params;

    const job = await getJobById(id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: job,
    });
  } catch (error) {
    console.error("Get job error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const getAllJobsController = async (req, res) => {
  try {
    const jobs = await getAllJobs();

    return res.status(200).json({
      success: true,
      count: jobs.length,
      data: jobs,
    });
  } catch (error) {
    console.error("Get all jobs error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const retryJobController = async (req, res) => {
  try {
    const { id } = req.params;

    const job = await retryJobById(id);

    return res.status(200).json({
      success: true,
      message: "Job retried successfully",
      data: {
        jobId: job._id,
        bullJobId: job.bullJobId,
        status: job.status,
      },
    });
  } catch (error) {
    console.error("Retry job error:", error);

    if (
      error.message === "Job not found" ||
      error.message === "Only failed jobs can be retried"
    ) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = {
  createJobController,
  getJobController,
  getAllJobsController,
  retryJobController,
};