const {
  calculateArea,
  isEven,
  convertToFahrenheit,
  createGreeting,
  getInitials,
  formatPrice,
  getLarger,
  isValidAge,
} = require('./from-scratch');

// Test your functions here!

// Problem 1
console.log(calculateArea(6, 7));
console.log(calculateArea(10, 5));

// Problem 2
console.log(isEven(1));
console.log(isEven(20));

// Problem 3 
console.log(convertToFahrenheit(10));
console.log(convertToFahrenheit(67));

// Problem 4
console.log(createGreeting("Felix"))

// Problem 5
console.log(getInitials("Felix", "Vargas"));

// Problem 6
console.log(formatPrice(77));
console.log(formatPrice(1));

// Problem 7
console.log(getLarger(6, 7));
console.log(getLarger(345, 221));

// Problem 8
console.log(isValidAge(13561));
console.log(isValidAge(23));
