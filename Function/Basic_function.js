/* 
============================================
FUNCTIONS - Reusable blocks of code
============================================
*/


// REGULAR FUNCTION
function greet(name) {    //name = parameter
    return "Hello " + name;
}
console.log(greet("John"));  //"Hello John"



// MULTIPLE PARAMETERS
function add(a, b) {
    return a + b;
}
console.log(add(5, 3)); 




// ARROW FUNCTION
const multiply = (a, b) => {
    return a * b;
};
console.log(multiply(4, 5)); 


let add = (x,y) => x+y;  //Arrow function without {...} and return; 


// DEFAULT PARAMETER
function greetUser(name = "Guest") {
    return "Hello " + name;
}
console.log(greetUser());        // "Hello Guest"
console.log(greetUser("Mike"));  // "Hello Mike"