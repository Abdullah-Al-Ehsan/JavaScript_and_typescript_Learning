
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



/* 
IMPORTANT ARRAY LOOPS:
*/

const numbers = [1, 2, 3, 4, 5];

numbers.forEach(                 //forEach() itself a built-in function
    function(num) {             // callback function
    console.log(num);  
});  // Prints: 1, 2, 3, 4, 5


// map 
const doubled = numbers.map(
    function(num) {
    return num * 2;   // [2, 4, 6, 8, 10]
});


// filter 
const big = numbers.filter(function(num) {
    return num > 3;  // [4, 5]
});


// find - Find FIRST item that matches
const found = numbers.find(
    function(num) {
    return num > 3;  // Returns 4 (first match)
});