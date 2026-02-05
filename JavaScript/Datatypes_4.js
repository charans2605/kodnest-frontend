// 1. Primitive Data types 

let a = 10;
console.log(typeof a);
console.log(a);

let b = 1.393;
console.log(typeof b);
console.log(b);

// Note: what ever you pass int, float, double it considered as a number in javascript //


// Undefined- Example 

let c ;
console.log(typeof c); // o/p: undefined
console.log(c); // o/p: undefined

let gender;
console.log(typeof gender);
console.log(gender);

// String - example

let c1 = 'A';
console.log(typeof c1);
console.log(c1);

let c2 = "Charan";
console.log(typeof c2);
console.log(c2);

let c3 = `Hello`; // backtext
console.log(typeof c3);
console.log(c3);

// Boolean - Example
let isValid = true;
console.log(typeof isValid);
console.log(isValid);

//Object - Example
let paymode = null;
console.log(typeof paymode);
console.log(paymode); // o/p: Object   // Note: The type of Null is Object. //

// 2. Complex Data types

// Functions
// Function Expression 

let greet = function() {
    console.log("Hello, everyone!");
}
greet();

// Array

const arr = [1, 2, 3, {name: "Naidu"}];
console.log(arr);
console.log(arr[3]);
console.log(typeof arr); // o/p: Object

// Object
let obj = {
    name: "Charan Naidu",
    age: 21,
    height: 5.9
}
console.log(obj);
console.log(Object.keys(obj));
console.log(Object.values(obj));
console.log(obj.name);
console.log(obj.age);
console.log(obj.height);
console.log(`Name is ${obj.name}`); 
console.log("Age is: " + obj.age); 