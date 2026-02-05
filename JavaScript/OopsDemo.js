// OOPS Concepts in JavaScript
// Using Objects
const emp = {
    eid : 800,
    ename : "Jeeva",
    esalary : 45000,

    work : function() {
        // console.log("Employee works");
        console.log(emp.ename + " works");
    },
    meeting : function() {
        // console.log("Attends meetings");
        console.log(emp.ename + " attends meeting");
    }
};

console.log(emp.ename);
console.log(emp.eid);
console.log(emp.esalary);
emp.work();
emp.meeting();

// Method 2
// Using class
class Employee {
    // Hard coding
    EmployeeName ;
    EmployeeId ;
    EmployeeSalary ;

    work() {
        console.log("Employee works");
    }
    meeting() {
        console.log("Attends meetings");
    }
}

const e = new Employee(); // a reference variable "e" is used to accessthe result and reference variable always used to store in const.
e.EmployeeName = "cherry";
e.EmployeeId = 102;
e.EmployeeSalary = 50000;
console.log(e.EmployeeName);
console.log(e.EmployeeId);
console.log(e.EmployeeSalary);
e.work();
e.meeting();

// Note: Here using this two methods we can not access mutliple emp details.but using constructor we can over come it.