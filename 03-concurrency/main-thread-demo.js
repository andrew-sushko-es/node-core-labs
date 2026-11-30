const perf = require("node:perf_hooks");
let counter = 0;
setInterval(() => {
  console.log(++counter);
}, 1000);
const longTask = () => {
  for (let i = 0; i < 100_000; i++) {
    console.log("LongTask");
  }
};
const start = perf.performance.now();
longTask();
const end = perf.performance.now();
console.log("duration: ", end - start);
