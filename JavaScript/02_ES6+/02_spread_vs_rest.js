/* ==============================================
        JAVASCRIPT SPREAD & REST OPERATORS
  ==============================================
  Spread → Expands elements  >> Example: [1,2,3] → 1 2 3
  
  Rest → Collects elements  >>  Example:1 2 3 → [1,2,3]
 
  Topics Covered:
  1. Spread Operator Basics
  2. Spread with Arrays
  3. Spread with Objects
  4. Spread in Function Arguments

  5. Rest Operator Basics
  6. Rest in Function Parameters
  7. Rest with Destructuring
  8. Spread vs Rest (Comparison)
*/



// ─────────────────────────────────────
// 1. SPREAD OPERATOR BASICS
// ─────────────────────────────────────
// Spread expands an array or object into individual elements.

console.log("\n===== Spread Basic Example =====");

let numbers = [1, 2, 3];

console.log(numbers);   // prints the array
console.log(...numbers); // spread expands elements





// ─────────────────────────────────────
// 2. SPREAD WITH ARRAYS
// ─────────────────────────────────────
// Spread is commonly used to copy or merge arrays.

console.log("\n===== Spread with Arrays =====");

// Copying an array
let arr1 = [10, 20, 30];
let arr2 = [...arr1];   // creates a new copy

console.log("Original:", arr1);
console.log("Copied:", arr2);

// Merging arrays
let a = [1, 2];
let b = [3, 4];

let mergedArray = [...a, ...b];

console.log("Merged Array:", mergedArray);

// Why spread is useful :
// Without spread:

let arr3 = arr1;  // Problem : both point to same memory.
arr3.push(100);   // push 100 in both arr1 and arr3






// ────────────────────────────
// 3. SPREAD WITH OBJECTS
// ────────────────────────────
// Spread also works with objects for copying or merging.

console.log("\n===== Spread with Objects =====");

let person = {
  name: "Ehsan",
  age: 23
};

// copy object
let personCopy = {...person, Job: "Software Engineer"};  // new property added

console.log("Person:", person);
console.log("Copied Person:", personCopy);


// merging objects

let obj1 = {name: "ali", age: 10};
let obj2 = {city: 'Dhaka', Area: 'banani'};

let mergedObj = {...obj1, ...obj2};  // object merged

console.log("Merged Object:", mergedObj);



// If keys are same, last one overrides

let user = {name: "John", age: 20};
let updatedUser = {...user, age: 25};

console.log("Updated User:", updatedUser);




// ─────────────────────────────────────
// 4. SPREAD IN FUNCTION ARGUMENTS
// ─────────────────────────────────────
// Spread converts array elements into separate arguments.

console.log("\n===== Spread in Functions =====");

function add(a, b, c){
  return a + b + c;
}

let nums = [5, 10, 15];

console.log("Sum:", add(...nums));

// equivalent to:
// add(5,10,15)


// Another useful example

let maxNumber = Math.max(...nums);
console.log("Maximum:", maxNumber);










       
                // REST OPERATOR //



// ─────────────────────────────────────
// 5. REST OPERATOR BASICS
// ─────────────────────────────────────
// Rest collects multiple values into a single array.

console.log("\n===== Rest Operator =====");

function showNumbers(...values){
  console.log(values);
}

showNumbers(1,2,3,4,5);  // Output becomes: [1,2,3,4,5]




// ─────────────────────────────────────
// 6. REST IN FUNCTION PARAMETERS
// ─────────────────────────────────────
// Rest allows functions to accept unlimited arguments.

console.log("\n===== Rest in Functions =====");

function sumAll(...nums){

  let total = 0;
  for(let n of nums){
    total += n;
  }
  return total;
}

console.log("Total:", sumAll(1,2,3,4,5));  //unlimited arguments can be sent



// Rest must be the LAST parameter

function example(a, b, ...others){
  console.log("First:", a);
  console.log("Second:", b);
  console.log("Others:", others);
}

example(10,20,30,40,50);





// ─────────────────────────────────────
// 7. REST WITH DESTRUCTURING
// ─────────────────────────────────────
// Rest can collect remaining elements in destructuring.

console.log("\n===== Rest with Destructuring =====");

let numbers2 = [10,20,30,40,50];
let [first, second, ...remaining] = numbers2;
console.log("First:", first);
console.log("Second:", second);
console.log("Remaining:", remaining);
 


// Object destructuring with rest
let student = {
  name: "Alice",
  age: 21,
  major: "CSE",
  university: "XYZ"
};
let {name, ...otherDetails} = student;
console.log("Name:", name);
console.log("Other Details:", otherDetails);





// ─────────────────────────────────────
// 8. SPREAD vs REST (COMPARISON)
// ─────────────────────────────────────

console.log("\n===== Spread vs Rest =====");

// Spread example
let arrSpread = [1,2,3];
console.log(...arrSpread);

// Rest example
function restExample(...data){
  console.log(data);
}
restExample(1,2,3);



/*
  ============================================================
              MEMORY TRICKS — QUICK REFERENCE
  ============================================================
 
  Spread commonly used for:
  - Copy arrays
  - Merge arrays
  - Merge objects
  - Function arguments
 
  Rest commonly used for:
  - Functions with unlimited parameters
  - Destructuring remaining elements
*/