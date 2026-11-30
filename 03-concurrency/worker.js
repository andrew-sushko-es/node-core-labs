const { parentPort } = require("worker_threads");

const longTask = () => {
  for (let i = 0; i < 10_000_000; i++) {
    console.log("LongTask");
  }
};
longTask();
parentPort.postMessage("staus", {
  status: "finished",
});
