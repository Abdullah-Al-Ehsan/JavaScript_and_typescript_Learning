/* 
============================================
STRING METHODS - Built-in functions for text
============================================
*/


const text = "Hello World";

// LENGTH 
console.log(text.length);  // 11


// UPPERCASE / LOWERCASE
console.log(text.toUpperCase());  // "HELLO WORLD"
console.log(text.toLowerCase());  // "hello world"


// INCLUDES - Check if text contains something
console.log(text.includes("World"));  // true
console.log(text.includes("xyz"));    // false


// SLICE - Cut out part of text
console.log(text.slice(0, 5));   // "Hello" (from index 0 to 5)
console.log(text.slice(6));      // "World" (from index 6 to end)


// REPLACE - Replace text
console.log(text.replace("World", "JavaScript"));  // "Hello JavaScript"


// SPLIT - Convert string to array
const words = text.split(" ");  // ["Hello", "World"]
console.log(words);


// TRIM - Remove extra spaces in start and end of the string
const messy = "  Hello  ";
console.log(messy.trim());  // "Hello"


// charAt - Get character at position
console.log(text.charAt(0));  // "H"


// INDEXOF - Find position of text
console.log(text.indexOf("World"));  // 6 (starts at index 6)