/* 
============================================
MATH - Built-in mathematical functions
============================================
*/

// MATH.ROUND - Round to nearest integer
console.log(Math.round(4.7));  // 5
console.log(Math.round(4.3));  // 4

// Math.ceil
console.log(Math.ceil(4.1));  // 5

// Math.floor
console.log(Math.floor(4.9));  // 4

//Find largest number
console.log(Math.max(5, 10, 3, 8));  // 10

//Find smallest number
console.log(Math.min(5, 10, 3, 8));  // 3

//Random number between 0 and 1
console.log(Math.random());  // e.g., 0.456789

// Random number between 1 and 10
const random = Math.floor(Math.random() * 10) + 1;
console.log(random);  // Random: 1-10

// power function
console.log(Math.pow(2, 3));  // 8 

//Square root
console.log(Math.sqrt(16));  // 4

//Absolute value
console.log(Math.abs(-5));  // 5

//Pi constant
console.log(Math.PI);  // 3.141592653589793