// oop in typescript

//Defining a class in typescript
class Car {
    lisnse: number;
    constructor(lisnse: number = 100) {
        this.lisnse = lisnse;
    }
    move() {
        return this.lisnse;
        
    }
}
// instance of car clas
// console. log(new Car().move());

 
let obj = new Car(200);
console.log(obj.move());
  
 

