/* 
============================================
DATE - Work with dates and times
============================================
*/


// CREATE DATE OBJECT - Current date/time
const now = new Date();
console.log(now);  // Current date and time


// CREATE SPECIFIC DATE
const birthday = new Date("2000-05-15");
console.log(birthday);


// GET DATE PARTS
const today = new Date();

console.log(today.getFullYear());   // Year (e.g., 2024)
console.log(today.getMonth());      // Month (0-11, 0=January)
console.log(today.getDate());       // Day of month (1-31)
console.log(today.getDay());        // Day of week (0-6, 0=Sunday)
console.log(today.getHours());      // Hours (0-23)
console.log(today.getMinutes());    // Minutes (0-59)
console.log(today.getSeconds());    // Seconds (0-59)


// GET TIME IN MILLISECONDS
console.log(today.getTime());  // Milliseconds since Jan 1, 1970

// FORMAT DATE AS STRING
console.log(today.toDateString());      // "Mon Feb 10 2025"
console.log(today.toLocaleDateString()); // "2/10/2025"
console.log(today.toLocaleTimeString()); // "3:45:30 PM"

// SET DATE PARTS
const myDate = new Date();
myDate.setFullYear(2025);
myDate.setMonth(11);  // December (0-based)
myDate.setDate(25);   // 25th
console.log(myDate);  // December 25, 2025