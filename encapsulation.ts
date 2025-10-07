//ENCAPSULATION IN TYPESCRIPT
// encapsulation is achieved in typescript using access modifiers
// access modifiers are public, private, protected
//setter and getter methods are used to access private members of a class

class Employee {
    private empName: string;
    gender: string;

    public setEmpName(name: string): void {
        this.empName = name;
    }
    public getEmpName(): string {
        return this.empName;
    }
}
let employee = new Employee();
employee.setEmpName("John");
console.log(employee.getEmpName()); 

