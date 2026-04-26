const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const processJobByType = async (job) => {
  const { payload } = job.data;

  if (job.name === "email") {
    console.log("Simulating email sending...");
    await sleep(2000);

    if (payload.shouldFail) {
      throw new Error("Intentional email job failure");
    }

    return {
      message: "Email processed successfully",
      recipient: payload.to,
    };
  }

  if (job.name === "csv") {
    console.log("Simulating CSV processing...");
    await sleep(3000);

    return {
      message: "CSV processed successfully",
      fileName: payload.fileName,
      rowsProcessed: 120,
    };
  }

  if (job.name === "image") {
    console.log("Simulating image processing...");
    await sleep(2500);

    return {
      message: "Image processed successfully",
      fileName: payload.fileName,
      outputDimensions: {
        width: payload.width,
        height: payload.height,
      },
    };
  }

  throw new Error(`Unsupported job type: ${job.name}`);
};

module.exports = { processJobByType };