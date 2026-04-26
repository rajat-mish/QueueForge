const Job = require("../models/job.model");
const { jobQueue } = require("../config/queue");

const createJob = async ({ type, payload }) => {
  const dbJob = await Job.create({
    type,
    payload,
    status: "queued",
  });

  const bullJob = await jobQueue.add(
    type,
    {
      dbJobId: dbJob._id.toString(),
      payload,
    },
    {
      attempts: 3,
      backoff: {
        type: "exponential",
        delay: 2000,
      },
      removeOnComplete: false,
      removeOnFail: false,
    }
  );

  dbJob.bullJobId = bullJob.id;
  await dbJob.save();

  return dbJob;
};

const getJobById = async (id) => {
  return Job.findById(id);
};

const getAllJobs = async () => {
  return Job.find().sort({ createdAt: -1 });
};

const retryJobById = async (id) => {
  const existingJob = await Job.findById(id);

  if (!existingJob) {
    throw new Error("Job not found");
  }

  if (existingJob.status !== "failed") {
    throw new Error("Only failed jobs can be retried");
  }

  const bullJob = await jobQueue.add(
    existingJob.type,
    {
      dbJobId: existingJob._id.toString(),
      payload: existingJob.payload,
    },
    {
      attempts: existingJob.maxRetries || 3,
      backoff: {
        type: "exponential",
        delay: 2000,
      },
      removeOnComplete: false,
      removeOnFail: false,
    }
  );

  existingJob.status = "queued";
  existingJob.errorMessage = null;
  existingJob.result = null;
  existingJob.startedAt = null;
  existingJob.completedAt = null;
  existingJob.attemptsMade = 0;
  existingJob.bullJobId = bullJob.id;

  await existingJob.save();

  return existingJob;
};

module.exports = {
  createJob,
  getJobById,
  getAllJobs,
  retryJobById,
};