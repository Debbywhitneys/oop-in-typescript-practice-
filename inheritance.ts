//INHERITANCE TYPESCRIPT AND ACCESS MODIFIERS

class Vehicle { //base class
    public name: string;
    protected year: number = 2020;
    private model: string = "X5";//private member cannot be accessed outside the class
    constructor(name: string) {
        this.name = name;
        console.log(this.year);
    }
    move(distance: number = 100) {
        console.log(`${this.name} moved ${distance}m.`);
    }

}

//
class BMW extends Vehicle { //child class
    constructor(name: string) {
        super(name);
    }
    move(distance: number = 20) {
        console.log("BMW is moving");
        super.move(distance);
    }
    moveYear() {
        console.log(this.year); //private member cannot be accessed outside the class
    }

}
class mercedes extends Vehicle { //child class
    constructor(name: string) {
        super(name);
    }
    move(distance: number = 50) {
        console.log("Mercedes is moving");
        super.move(distance);
    }
}
let bmw = new BMW("BMW");
bmw.move();

bmw.moveYear();

let mercCar = new mercedes("Mercedes");
mercCar.move(1000);
console.log(bmw.name);

console.log(mercCar.name);
 //protected member cannot be accessed outside the class or its subclasses