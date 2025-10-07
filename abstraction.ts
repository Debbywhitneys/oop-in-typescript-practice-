// ABSTRACTION IN TYPESCRIPT
// abstraction is the process of hiding the implementation details and showing only the functionality to the user
// abstraction is achieved in typescript using abstract classes and interfaces
//


abstract class Bank { // abstract class
    abstract getRateOfInterest(): number {
        return 0;
    }
}

class SBI extends Bank {// inheriting abstract class
    getRateOfInterest(): number {
        return 7.5;
    }
}

class ICI extends Bank{
    getRateOfInterest(): number {
        return 0.5
    }
}
//upcasting lets us treat a subclass object as an instance of its superclass
let sbi: Bank = new SBI(); //upcasting
console.log( sbi.getRateOfInterest());
let ici: Bank = new ICI(); //upcasting
console.log( ici.getRateOfInterest());