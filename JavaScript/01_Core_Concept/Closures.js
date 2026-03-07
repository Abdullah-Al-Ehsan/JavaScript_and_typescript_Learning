


/*  A closure is when an inner function "remembers" and has access 
    to variables from its outer (parent) function, even AFTER 
    the outer function has finished executing.
*/


function greeting(message) {
   return function(name){
        return message + ' ' + name;
   }
}
let sayHi = greeting('Hi');        //closure 
let sayHello = greeting('Hello');  // closure

console.log(sayHi('John'));    // Hi John
console.log(sayHello('John')); // Hello John



/*
  STEP 1: Call greeting('Hi'):
  What happens:
1. greeting('Hi') executes and message = 'Hi' is stored
2. Inner function is returned and sayHi holds the returned function also the message.
4. greeting() finishes executing but message is not destroyed because closure keeps it.


STEP 2: Execute sayHi('John')
What happens:
1. sayHi holds the returned inner function [function(name){...}] and still remember message = Hi
2. name = 'John' is passed as parameter 
3. Returns 'Hi' + ' ' + 'John' = 'Hi John'

>> sayHello is a different closure that holds the function and message.

*/
