
/* 
============================================
ARRAY METHODS - Built-in functions for lists
============================================
Array = List of items in [ ]
*/


const fruits = ["Apple", "Banana"];


// LENGTH 
console.log(fruits.length);  // 3


// PUSH 
fruits.push("Mango");  // ["Apple", "Banana", "Mango"]

// POP 
fruits.pop();  // Removes "Mango"


// UNSHIFT - Add to START
fruits.unshift("Grapes");  // ["Grapes", "Apple", "Banana", ]

// SHIFT - Remove from START
fruits.shift(); 


// INCLUDES - Check if item exists
console.log(fruits.includes("Apple"));  // true


// INDEXOF - Find position of item
console.log(fruits.indexOf("Banana"));  // 1


// SLICE - (start index, end inedex)
const some = fruits.slice(0, 2);  // [ 'Apple', 'Banana' ]


// SPLICE - (start index, total delete, new element added in that place)
fruits.splice(0, 1, "Kiwi");   // [ 'Apple', 'Banana' ]  ->  [ 'Kiwi', 'Banana' ]



// JOIN - convert array to string
console.log(fruits.join(", "));  // "Apple, Banana, Orange"


// REVERSE
fruits.reverse();  


// SORT 
fruits.sort(); 






// Some advance builtin Methods.  


/* 
IMPORTANT ARRAY LOOPS:
*/



const numbers = [1, 2, 3, 4, 5];

// forEach : 
numbers.forEach(                 //forEach() itself a built-in function
    function(num) {             // callback function
    console.log(num);  
});  // Prints: 1, 2, 3, 4, 5





// map :

// Creates a new array by applying a function to every element.
// Example:
const a = [1, 2, 3, 4, 5];

const doubledNumbers = a.map(function(number) {
    return number * 2;       
});
// doubledNumbers = [2, 4, 6, 8, 10]






// filter :

// Creates a new array containing only the elements that satisfy the given condition.
// Example:
const b = [1, 2, 3, 4, 5, 6];

const evenNumbers = b.filter(function(number) {
    return number % 2 === 0;      
});
// evenNumbers = [2, 4, 6]





// find :
// Returns the first element that satisfies the given condition. Returns undefined if no element is found.
// Example:
const c = [10, 20, 30, 40, 50];

const result = c.find(function(number) {
    return number > 25;
});

// result = 30