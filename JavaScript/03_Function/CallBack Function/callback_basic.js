
//call me back when you're done
// A simple callback example

function greet(name, callback) {          // callback = Goodbye function memory address (ref)
    console.log("Hello, " + name);
    callback();
}

function Goodbye() {
    console.log("Goodbye!");
}


greet("Alice", Goodbye);  //Passing Goodbye() MEMORY ADDRESS (pointer) to where Goodbye function is stored




