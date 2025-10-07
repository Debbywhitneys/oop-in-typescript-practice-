//ENCAPSULATION IN TYPESCRIPT
var Employee = /** @class */ (function () {
    function Employee() {
    }
    Employee.prototype.setEmpName = function (name) {
        this.empName = name;
    };
    Employee.prototype.getEmpName = function () {
        return this.empName;
    };
    return Employee;
}());
var employee = new Employee();
employee.setEmpName("John");
console.log(employee.getEmpName());
