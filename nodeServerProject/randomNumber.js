// randomNumber module

// a. random() function
function random() {
  return Math.random();
}

// b. Execute the function
const result = random();

// c. Log the result
console.log(result);

// d. Export the module
module.exports = { random };