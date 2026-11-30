// Object is a collection of properties !
// Calling the class and class functions here 

const Person = require('./Classes')

let person = {
    firstName: "Johnish",
    lastName: "Doeish",
    age: 24,
    fullName: function () {
        // this means represents the same object
        console.log(this.firstName + ' ' + this.lastName);
    }
}
console.log(person.fullName());
console.log(person.firstName);

// Using Array 
console.log(person['lastName']);

// incase you want change the name of the object
person.firstName = "Timish";
console.log(person.firstName);

// To add the property that does not exist in the object 
person.gender = "Male";
console.log(person);

// to delete the type in the object
delete person.gender;
console.log(person);

// To make sure that one exists or not , then use the in keyword
console.log('gender' in person)

// To Loop over the object then !
for (let key in person) {
    console.log(person[key]);
}

// To Print the fullname from the class Person
const person3 = new Person("Vinyas", 'Prabhu');
person3.fullName();