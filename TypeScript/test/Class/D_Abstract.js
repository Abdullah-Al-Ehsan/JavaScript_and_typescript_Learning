"use strict";
// abstract class cannot be instantiated directly. It acts as a BLUEPRINT for subclasses.
class Animal {
    constructor(petName, petAge) {
        this.petName = petName;
        this.petAge = petAge;
    }
    describe() {
        console.log(`I am ${this.petName}, petAge ${this.petAge}`);
    }
}
class Horse extends Animal {
    constructor(petName, petAge, breed) {
        super(petName, petAge);
        this.breed = breed;
    }
    Sound() {
        console.log(this.petName + 'Woof!');
    }
    getType() {
        return "Horse";
    }
    fetch() {
        console.log(`${this.petName} fetches the ball!`);
    }
}
class Cat extends Animal {
    constructor(petName, petAge, isIndoor) {
        super(petName, petAge);
        this.isIndoor = isIndoor;
    }
    Sound() {
        console.log(this.petName + 'Meow!');
    }
    getType() {
        return "Cat";
    }
}
// const a = new Animal("Some Animal", 5); → ERROR
const horse = new Horse("Rexo", 6, "black");
const cat = new Cat("Luna", 2, true);
horse.describe();
horse.Sound();
horse.fetch();
console.log(horse.getType());
cat.describe();
cat.Sound();
console.log(cat.getType());
