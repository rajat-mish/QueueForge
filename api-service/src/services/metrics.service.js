const Job = require("../models/job.model");

const getOverviewMetrics = async () => {
  const total = await Job.countDocuments();

  const completed = await Job.countDocuments({ status: "completed" });
  const failed = await Job.countDocuments({ status: "failed" });
  const processing = await Job.countDocuments({ status: "processing" });
  const queued = await Job.countDocuments({ status: "queued" });

  const successRate =
    total === 0 ? 0 : ((completed / total) * 100).toFixed(2);

  return {
    total,
    completed,
    failed,
    processing,
    queued,
    successRate: `${successRate}%`,
  };
};

const getJobStatsByType = async () => {
  const stats = await Job.aggregate([
    {
      $group: {
        _id: "$type",
        total: { $sum: 1 },
        completed: {
          $sum: { $cond: [{ $eq: ["$status", "completed"] }, 1, 0] },
        },
        failed: {
          $sum: { $cond: [{ $eq: ["$status", "failed"] }, 1, 0] },
        },
      },
    },
  ]);

  return stats;
};

module.exports = {
  getOverviewMetrics,
  getJobStatsByType,
};