// My collector module

// Import from myFirst and mySecond
const myFirst = require("./myFirst");
const mySecond = require("./mySecond");

// Pass value 5 to both functions
const result1 = myFirst.myMultiplier(5);
const result2 = mySecond.myMultiplier(5);

// Log both results
console.log(result1);
console.log(result2);




// Import fs module
const fs = require("fs");

// Write result1 to results.txt
fs.writeFileSync(
  "results.txt",
  `The value of 14 when passed through the myMultiplier function is ${myFirst.myMultiplier(14)}.\n`
);

// Append result2 to results.txt
fs.appendFileSync(
  "results.txt",
  `The value of 14 when passed through the myMultiplier function is ${mySecond.myMultiplier(14)}.\n`
);

console.log("results.txt created!");