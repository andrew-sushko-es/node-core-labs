const perf = require("node:perf_hooks");
const path = require("path");
const { Worker } = require("node:worker_threads");
let counter = 0;
const interval = setInterval(() => {
  console.log(++counter);
}, 100);

const runWorkerTask = () => {
  return new Promise((resolve, reject) => {
    console.log(path.resolve(__dirname, "worker.js"));
    const worker = new Worker(`${path.resolve(__dirname, "worker.js")}`, {
      workerData: { count: 1_000_000_000 },
    });

    worker.on("message", resolve);
    worker.on("error", reject);
    worker.on("exit", (code) => {
      if (code !== 0) {
        reject(new Error(`Worker stopped with exit code ${code}`));
      }
    });
  });
};

const start = perf.performance.now();
const run = async () => {
  try {
    return runWorkerTask();
  } catch (error) {
    throw error;
  }
};
run().then((result) => {
  console.log(result);
  const end = perf.performance.now();
  console.log("duration: ", end - start);
  clearInterval(interval);
});
