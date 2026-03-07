/* 
============================================
SCOPE - Where variables can be accessed
============================================

FUNCTION SCOPE (var):
- Variables declared with 'var' are function-scoped
- Accessible anywhere in the function


BLOCK SCOPE (let, const):
- Variables declared with 'let' and 'const' are block-scoped
- Only accessible inside { } where they're declared
============================================
*/



// FUNCTION SCOPE (var)
function testVar() {
    if(true){
        var x = 10; 
    }
    console.log(x);   //10
}
testVar();



// BLOCK SCOPE (let, const)
function testLet() {
    if (true) {
        let y = 20;  
        const z = 30;
    }
    console.log(y);  //ERROR! y not accessible here
}
testLet();



// GLOBAL SCOPE - 
const globalVar = "I'm global";

function showGlobal() {
    console.log(globalVar); 
}
showGlobal();
