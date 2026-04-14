// My first module

// a. Simple log
console.log("My first module");

// c. myMultiplier function - 2 times the parameter
function myMultiplier(number) {
  return number * 2;
}

// d. Execute with number 4
const result = myMultiplier(4);

// e. Log the result
console.log(result);

// f. Export the function
module.exports = { myMultiplier };