// Classes and its objects
//  to export the class and its functions in other files 

module.exports = class Person {
    age = 25;
    location1 = 'Madgascar';

    // with the help of property
    get location2() {
        return 'Canada';
    }

    // constructor is created when an object of the class is created
    constructor(firstName, lastName) {
        this.firstName = firstName; // This makes the firstName access across the entire class
        this.lastName = lastName;
    }

    // Methods inside class
    fullName() {
        console.log(`${this.firstName} ${this.lastName}`);
    }
}

// Comment this, because when try to create objects in same class while exporting will lead to error

// const person1 = new Person("Kailash", "Kamathe");
// const person2 = new Person('Paigar', 'Amber');
// console.log(person1.age);
// console.log(person1.location1); // Property
// console.log(person1.location2);
// person1.fullName(); // Function ()
// person2.fullName();
// console.log(person2.age);