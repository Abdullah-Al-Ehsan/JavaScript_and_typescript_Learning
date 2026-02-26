/* 
============================================
VARIABLES - Store data/values
============================================
*/

// const - Cannot be changed
const name = "John";
const age = 25; // ERROR! Cannot reassign const

// let - Can be changed
let score = 100;
score = 150; 


/* 
DATA TYPES:
*/
const text = "Hello";           // String (text)
const number = 42;              // Number
const decimal = 3.14;           // Number (decimal)
const isActive = true;          // Boolean (true/false)
const nothing = null;           // Null (intentionally empty)
let notDefined;                 // undefined (not assigned yet)



// Null and undefined :
// undefined: variable declared but not initialize
// null :  Intentionally set to "empty"

let value;
console.log(value);  // undefined
let num=null;     // value == num

function doNothing() {
    // No return
}
console.log(doNothing()); // undefined

const arr = [1, 2, 3];
console.log(arr[10]);  // undefined