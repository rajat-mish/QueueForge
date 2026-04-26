const { Worker } = require("bullmq");
const IORedis = require("ioredis");
require("dotenv").config();

const connection = new IORedis({
  host: process.env.REDIS_HOST,
  port: Number(process.env.REDIS_PORT),
  maxRetriesPerRequest: null,
});

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const worker = new Worker(
  "jobQueue",
  async (job) => {
    console.log("\n----------------------------");
    console.log(`Processing job ID: ${job.id}`);
    console.log(`Job type: ${job.name}`);
    console.log("Payload:", job.data);

    if (job.name === "email") {
      console.log("Simulating email sending...");
      await sleep(2000);
      console.log("Email job completed");
      return { message: "Email processed successfully" };
    }

    if (job.name === "csv") {
      console.log("Simulating CSV processing...");
      await sleep(3000);
      console.log("CSV job completed");
      return { message: "CSV processed successfully" };
    }

    if (job.name === "image") {
      console.log("Simulating image processing...");
      await sleep(2500);
      console.log("Image job completed");
      return { message: "Image processed successfully" };
    }

    throw new Error(`Unsupported job type: ${job.name}`);
  },
  {
    connection,
    concurrency: 5,
  }
);

worker.on("completed", (job, result) => {
  console.log(`Job ${job.id} completed successfully`);
  console.log("Result:", result);
});

worker.on("failed", (job, err) => {
  console.error(`Job ${job?.id} failed`);
  console.error("Error:", err.message);
});

worker.on("error", (err) => {
  console.error("Worker error:", err);
});

console.log("Worker service is running...");