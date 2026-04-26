const {
  getOverviewMetrics,
  getJobStatsByType,
} = require("../services/metrics.service");

const getOverviewController = async (req, res) => {
  try {
    const data = await getOverviewMetrics();

    return res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    console.error("Metrics error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const getTypeStatsController = async (req, res) => {
  try {
    const data = await getJobStatsByType();

    return res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    console.error("Type stats error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = {
  getOverviewController,
  getTypeStatsController,
};