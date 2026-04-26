const express = require("express");
const cors = require("cors");
const jobRoutes = require("./routes/job.routes");

const app = express();
const metricsRoutes = require("./routes/metrics.routes");

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "QueueForge API is running",
  });
});



app.use("/jobs", jobRoutes);
app.use("/metrics", metricsRoutes);

module.exports = app;