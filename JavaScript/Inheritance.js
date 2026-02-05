// Parent class
class Employee {
    constructor(name, id, salary) {
        this.name = name;
        this.id = id;
        this.salary = salary;
    }
    displayDetails() {
        console.log(`Name: ${this.name}, ID: ${this.id}, Salary: ${this.salary}`);
    }
    skillsInfo() {
        console.log(`${this.name}'s Skills: ${this.skills.join(", ")}`);
    }
}

// Child class Developer
class Developer extends Employee {
    constructor(name, id, salary, skills) {
        super(name, id, salary);  // call parent constructor
        this.skills = skills;
    }
    skillsInfo() {
        console.log(`${this.name}'s Developer Skills: ${this.skills.join(", ")}`); // Function Overriding happens here, because we are changing the implementation of skillsInfo method in child class.
    }
    project(projectName) {
        console.log(`${this.name} is working on project: ${projectName}`); // specialized method because it is present only in child class not in parent class.
    }
}

// Child class Tester
class Tester extends Employee {
    constructor(name, id, salary, tools) {
        super(name, id, salary);  // call parent constructor
        this.tools = tools;
    }
    skillsInfo() {
        console.log(`${this.name} tester skills: ${this.tools.join(", ")}`);  
    }
    project(projectName) {
        console.log(`${this.name} is testing project: ${projectName}`);
    }
}

const dev  = new Developer("Ram", 80, 55000, ["JavaScript", "React", "Node.js"]);
dev.displayDetails();
dev.skillsInfo();
dev.project("E-Commerce Website");

console.log("----------------------------------------------------------------------");

const tester = new Tester("Charan", 82, 55000, ["Selenium", "Postman", "JMeter"]);
tester.displayDetails();
tester.skillsInfo();
tester.project("Banking Application");


// Note: Any method which is inherited from parent class and then changing the implementation in the child class, these methods are called over riding or function over riding.//
// present only in child class not in parent class is called child specific method.
// Join method -- join method is used to join the elements in the array.