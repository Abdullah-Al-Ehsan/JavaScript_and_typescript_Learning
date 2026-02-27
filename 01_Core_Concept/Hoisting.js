
/* 
============================================
HOISTING - JavaScript moves declarations to the top
============================================

WHAT IS HOISTING?
- JavaScript "lifts" variable and function declarations to the top.

 var - hoisted with undefined
 let/const - hoisted only
*/



// VAR HOISTING - 
//  Hoisted, initialized as undefined
console.log(a); // undefined    [--- we try to access before declaration]
var a = 10;
console.log(a); // 10
/*
GEC(Memory creation phase):
var a = undefined  // Hoisting + initialization
GEC(Execution Phase):
  line1 → console.log(a) → undefined  
  line2 → a = 10
  line3 → console.log(a) → 10  
*/





// LET/CONST HOISTING -
//  Hoisted, but NOT initialized
console.log(b); // ReferenceError      [--- we try to access before declaration]
let b = 10;
console.log(b);
/*
GEC(Memory creation phase):
 let b;   // Hoisting but no value initialized.
GEC(Execution Phase):
  line1 → console.log(b) →  ReferenceError (TDZ active)
  line2 → never reached
*/


//LET/CONST HOISTING - [--- we try to access AFTER declaration]
let c;
console.log(c); // undefined 
c=10;
console.log(c); //10
/*
How it works this time?:
GEC(memory Creation):
 let c;   //Hoisted but no value initialized.
GEC(Execution Phase):
 line1 → let c;   // value initialized as undefined
 line2 → output undefined 
 */






// FUNCTION HOISTING - 
//   Functions are fully hoisted
sayHello();  //"Hello!"

function sayHello() {
    console.log("Hello!");
}
// JavaScript moves function declaration to top, so it works




// FUNCTION EXPRESSION - NOT fully hoisted
// greet();  // TypeError: greet is not a function
var greet = function() {
    console.log("Hi!");
};
greet();  //Works now

/* 
WHAT JAVASCRIPT DOES:
var greet;           // Declaration hoisted
greet();             // greet is undefined, not a function yet
greet = function()   // Assignment stays here
  {
    console.log("Hi!");
  };
*/


// ARROW FUNCTION 
//     - NOT hoisted
sayBye();  //  ReferenceError
const sayBye = () => {
    console.log("Bye!");
};
sayBye();  // Works



// REAL-WORLD EXAMPLE - Why let/const is better
function usingVar() {
    console.log(x);  // undefined (confusing!)
    var x = 10;
    console.log(x);  // 10
}

function usingLet() {
    // console.log(y);  // Error (clear error message!)
    let y = 10;
    console.log(y);  // 10
}




// HOISTING IN LOOPS 
//    - Common bug with var
for(var i=0; i<3; i++) {
    setTimeout(function() {
        console.log(i);  // Prints: 3, 3, 3 (all 3!)
    }, 100);
}
// Why? var is function-scoped, all timeouts share same 'i'

// Fix with let - block-scoped
for (let j=0; j<3; j++) {
    setTimeout(function() {
        console.log(j);  // Prints: 0, 1, 2 (correct!)
    }, 100);
}

