// POLYMORPHISM IN TYPESCTRIPT





// base class 
class Animal {
    // A general method that can be overridden by child classes
    makeSound(): void {
        console.log("Some generic animal sound");
    }
}

// Child class 1
class Dog extends Animal {
    // Overriding the makeSound method for Dog
    makeSound(): void {
        console.log("The dog barks: Woof! Woof!");
    }
}

// 🔹 Child class 2
class Cat extends Animal {
    // Overriding the makeSound method for Cat
    makeSound(): void {
        console.log("The cat meows: Meow! Meow!");
    }
}

// 🔹 Child class 3
class Cow extends Animal {
    // Overriding the makeSound method for Cow
    makeSound(): void {
        console.log("The cow moos: Moo! Moo!");
    }
}


// each one behaves differently when makeSound() is called.
let animals: Animal[] = [new Dog(), new Cat(), new Cow()];


for (let animal of animals) {
    animal.makeSound();
}
