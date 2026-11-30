// Inheritance - main Pillar , inherit class / property and methods of another class
// From class where the inheritance happens is super class
// If parent class has constructor, then the child class should have the same constrcutor

const Person = require('./Classes')
class Pet extends Person {

    get location1() {
        return "Blue-Cross"
    }

    // Call Parent class constructor as first step 
    constructor(firstName, lastName) {
        super(firstName, lastName)
    }
}

const pet = new Pet('Mocky', 'Lichel');
pet.fullName();
// While commenting location property - Prints Canada
console.log(pet.location1);

// After Uncommenting - override Happens
console.log(pet.location1);