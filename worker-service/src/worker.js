require("dotenv").config();
const { Worker } = require("bullmq");
const IORedis = require("ioredis");
const connectDB = require("./config/db");
const Job = require("./services/job.model");
const { processJobByType } = require("./processors/job.processor");

const connection = new IORedis({
  host: process.env.REDIS_HOST,
  port: Number(process.env.REDIS_PORT),
  maxRetriesPerRequest: null,
});

const startWorker = async () => {
  await connectDB();

  const worker = new Worker(
    "jobQueue",
    async (bullJob) => {
      const { dbJobId } = bullJob.data;

      console.log("\n----------------------------");
      console.log(`Processing Bull Job ID: ${bullJob.id}`);
      console.log(`Linked DB Job ID: ${dbJobId}`);
      console.log(`Job type: ${bullJob.name}`);

      await Job.findByIdAndUpdate(dbJobId, {
        status: "processing",
        startedAt: new Date(),
        attemptsMade: bullJob.attemptsMade,
        errorMessage: null,
      });

      const result = await processJobByType(bullJob);

      await Job.findByIdAndUpdate(dbJobId, {
        status: "completed",
        result,
        completedAt: new Date(),
        attemptsMade: bullJob.attemptsMade,
        errorMessage: null,
      });

      return result;
    },
    {
      connection,
      concurrency: 5,
    }
  );

  worker.on("completed", async (bullJob, result) => {
    console.log(`Job ${bullJob.id} completed successfully`);
    console.log("Result:", result);
  });

  worker.on("failed", async (bullJob, err) => {
    console.error(`Job ${bullJob?.id} failed`);
    console.error("Error:", err.message);

    if (!bullJob) return;

    const { dbJobId } = bullJob.data;

    const isFinalAttempt =
      bullJob.attemptsMade >= (bullJob.opts.attempts || 1);

    await Job.findByIdAndUpdate(dbJobId, {
      status: isFinalAttempt ? "failed" : "queued",
      attemptsMade: bullJob.attemptsMade,
      errorMessage: err.message,
      completedAt: isFinalAttempt ? new Date() : null,
    });
  });

  worker.on("error", (err) => {
    console.error("Worker error:", err);
  });

  console.log("Worker service is running...");
};

startWorker();