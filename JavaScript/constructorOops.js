// Constructor -- Using this helps to define and access more numbers of employee details.

class Employee {
    constructor(name, id, salary) {
        this.name = name;
        this.id = id;
        this.salary = salary;
    }

    work() {
        // console.log(e.name + " works");
        console.log(this.name + " works");
    }
    meeting() {
        // console.log(e.name + " Attends meetings");
        console.log(this.name + " Attends meetings");
    }
}

const e = new Employee("Ram", 80, 60000); // a reference variable "e" is used to accessthe result and reference variable always used to store in const.
console.log(e.name);
console.log(e.id);
console.log(e.salary);
e.work();
e.meeting();    

const e1 = new Employee("Charan tej", 82, 65000); // a reference variable "e1" is used to accessthe result and reference variable always used to store in const.
console.log(e1.name);
console.log(e1.id);
console.log(e1.salary);
e1.work();
e1.meeting();   