const perf = require("node:perf_hooks");
const { Worker } = require("node:worker_threads");
let counter = 0;
setInterval(() => {
  console.log(++counter);
}, 1000);

const runWorkerTask = () => {
  return new Promise((resolve, reject) => {
    console.log(`${process.cwd()}/worker.js`);
    const worker = new Worker(`${process.cwd()}/03-concurrency/worker.js`);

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
const run = async () => runWorkerTask();
run().then((result) => console.log(result));
const end = perf.performance.now();
console.log("duration: ", end - start);
