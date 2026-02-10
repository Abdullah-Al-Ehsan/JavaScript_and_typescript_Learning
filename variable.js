/* 
============================================
VARIABLES - Store data/values
============================================

3 WAYS TO DECLARE:
1. var   - Old way (avoid using)
2. let   - Can change value later
3. const - Cannot change value (constant)

RULE: Use const by default, let only when you need to change value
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

