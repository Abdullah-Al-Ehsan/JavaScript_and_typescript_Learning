
/*  A closure is when an inner function "remembers" and has access 
    to variables from its outer (parent) function, even AFTER 
    the outer function has finished executing.
*/


function createCounter() {
    let count = 0;          // Local variable

    return function increment() {
        count++;
        console.log(count);
    };
}

const counter = createCounter();   //The inner function is returned and counter holds it now. 

counter(); // 1                    //The outer function has finished executing, but the inner function 
counter(); // 2                    // still has access to the count variable.
counter(); // 3


/*
  usually we can't call a function outside of its scope, but closure allows to do that. If the inner
  function is returned from the outer function, it can be called outside of its scope.
   Normally, local variables are destroyed after a function finishes.

  But if an inner function still uses those variables, JavaScript
  keeps them in memory.

  This is called a CLOSURE.

  That's why 'count' remembers its previous value:
      1 → 2 → 3
  */