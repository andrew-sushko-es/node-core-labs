const { parentPort, workerData } = require("worker_threads");
console.log(workerData);
const longTask = () => {
  let count = 0;
  for (let i = 0; i < workerData.count; i++) {
    count++;
  }
  return count;
};

parentPort.postMessage({
  status: "finished",
  data: longTask(),
});
