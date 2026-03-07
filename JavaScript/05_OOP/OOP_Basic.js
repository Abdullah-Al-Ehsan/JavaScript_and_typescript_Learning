// ==============================================
//                JS OOP 
// ==============================================
// Topics Covered:
//  1. Class & Constructor
//  2. Properties & Methods
//  3. Encapsulation (Private Fields)
//  4. Inheritance (extends & super)
//  5. Polymorphism (Method Overriding)
//  6. Static Methods & Properties
//  7. Getters & Setters
// ==============================================



// ─────────────────────────────────────
// 1. CLASS & CONSTRUCTOR
// ─────────────────────────────────────
class Animal {

  #sound;
  constructor(name, age, sound) {           // run autometic when an object is created.
    this.name = name;    // public property
    this.age = age;     
    this.#sound = sound; // private property [Only accessible inside the class.]
  }
 
  introduce() {
    console.log(`Hi, I am ${this.name}, age ${this.age}.`);
  }

  speak() {
    console.log(`${this.name} says: ${this.#sound}`);
  }

  // SETTER - GETTER [Encapsulation]
  get info() {
    return `${this.name} (${this.age} yrs)`;
  }

  set newAge(value) {
    if (value < 0) console.log("Age cannot be negative!");
    else this.age = value;
  }

  // Static Method:         can be access with class itself, not instance [Animal.details()]  
    static details() {
    console.log("Animals are living organisms.");
     }
}



// INHERITANCE 
//   — Dog extends Animal

class Dog extends Animal {
  constructor(name, age, breed) {   //When a child class has a constructor, it must call the parent constructor.
    super(name, age, "Woof!");     // calling Parent[Animal] constructor ; 
    this.breed = breed;            // Dog's own property
  }

  // 5. POLYMORPHISM — Overriding speak()
  speak() {
    console.log(`${this.name} the dog barks loudly: WOOF WOOF!`);
  }

  // Dog's own method
  fetch() {
    console.log(`${this.name} fetches the ball!`);
  }
}


//   — Cat extends Animal

class Cat extends Animal {
  constructor(name, age) {
    super(name, age, "Meow");
  }

  speak() {   //override speak() of parent class
    console.log(`${this.name} the cat says softly: meow...`);
  }
}



// ──────────────────────────────
// 8. OBJECT CREATION & USAGE
// ──────────────────────────────

console.log("\n===== Animal =====");
let animal = new Animal("Pets", 10, "meow");
animal.introduce();
animal.speak();
console.log(animal.info);
animal.newAge = 6;
console.log(animal.info);
Animal.details();

console.log("\n===== Dog =====");
let dog = new Dog("Tommy", 3, "shepward");
dog.introduce();  //introduce() Animal class er method
dog.speak();   // overridden
dog.fetch();   // Dog's own method
console.log(dog.info);

console.log("\n===== Cat =====");
const cat = new Cat("Lily", 2);
cat.introduce();
cat.speak();   // overridden
console.log(cat.info);




/*
   When  let dog = new Dog("Tommy", 3, "shepward"); run :
   1 → Dog constructor runs
   2 → super() calls Animal constructor
   3 → properties assigned 
   4 → object created 
   
   Final Object : Dog {
            name: "Tommy",
            age: 3,
            breed: "shepward"
          }
*/



// ============================================================
//             MEMORY TRICKS — QUICK REFERENCE
// ============================================================
// Overriding → Child "rides over" parent method
// Encapsulation → Private field (#field) hides data
// Inheritance → Child gets all parent features + new
// Static → Belongs to class, not object
// Getter/Setter → Access or validate properties safely
// ============================================================