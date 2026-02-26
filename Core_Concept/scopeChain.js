/*
Global Scope (Window/Global)
        ↑
        │
Module/Function Scope
        ↑
        │
Block Scope (let/const)
        ↑
        │
Inner Function Scope

 */




let globalVar = "global";  //global scope

function outerFunction() {

    let outerVar = "outer";
    
    function innerFunction() {

        let innerVar = "inner";
        
        console.log(innerVar);    // Finds in current scope
        console.log(outerVar);    // Finds in inner -> outer function's scope
        console.log(globalVar);   // Finds in inner-> outer-> global scope
    }
    innerFunction();
}

outerFunction();