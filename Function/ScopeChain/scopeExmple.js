


let animal = "cat";          // ← Global scope

function bark() {           // ← Defined in global scope
    console.log(animal);    // Looks for 'animal' in its OWN scope chain
}

function walk() {           // ← Also defined in global scope
    let animal = "dog";      // ← Local variable (only exists inside walk)
    bark();                 
}

walk();