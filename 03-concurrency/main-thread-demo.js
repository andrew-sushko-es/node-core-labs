const perf = require("node:perf_hooks");
let counter = 0;
setInterval(() => {
  console.log(++counter);
}, 1000);
const longTask = () => {
  let count = 0;
  for (let i = 0; i < 1_000_000_000; i++) {
    count++;
  }
  return count;
};
const start = perf.performance.now();
console.log(longTask());
const end = perf.performance.now();
console.log("duration: ", end - start);
