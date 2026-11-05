/* 
============================================
OBJECTS - Store related data together
============================================

SYNTAX: { key: value }
Like a real-world object with properties
Example: A person has name, age, city
============================================
*/


// CREATE OBJECT
const person = {
    name: "John",      // property: value
    age: 25,
    isStudent: true,
    skills: ["JavaScript", "React", "CSS"],
    location: {
            city: "Osaka",
            zip: 94105
        }
};

// Dot notation access
console.log(person.name); 
console.log(person.skills[1]);
console.log(person.location.city);

// Bracket notation access
console.log(person["age"]); 
console.log(person.location["zip"]);
console.log(person["location"]["city"]);

person.age = 26;   //MODIFY PROPERTY
person.country = "USA";  //ADD NEW PROPERTY
delete person.isStudent;  //DELETE PROPERTY


// OBJECT WITH METHOD (function inside object)
const car = {
    brand: "Toyota",
    model: "Camry",
    year: 2020,
    
    start: function a() {
        return "Car started!";
    },
    stop: function b() {
        return "Car stopped!";
    }
};
console.log(car.start());  // "Car started!"
console.log(car.stop());   // "Car stopped!"



// LOOP THROUGH OBJECT
const student = { name: "Alice", age: 20, grade: "A" };

for (let i in student) {
    console.log(i);
    console.log(student[i]);
}

console.log(Object.keys(student));    // ["name", "age", "grade"]
console.log(Object.values(student));  // ["Alice", 20, "A"]
console.log(Object.entries(student)); // [ ["name", "Alice"], ["age", 20], ["grade", "A"] ]





// change value in const object.

const x = {
    
}