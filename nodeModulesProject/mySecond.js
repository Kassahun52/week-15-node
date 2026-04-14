//My second module

// myMultiplier function - 3 times the parameter
function myMultiplier(number) {
  return number * 3;
}

// Execute with number 4
const result = myMultiplier(4);

// Log the result
console.log(result);

// Export the function
module.exports = { myMultiplier };