// Variable Hoisting

var a; // Hoisted
console.log(a); // o/p: undefined
a = 10;
console.log(a); // o/p: 10

// Ex var
console.log(f); // Undefined
var f;
f = 10;

// Note: Any varibale declared with the help of var are hoisted.


// Let 

// Ex 1
let b;
console.log(b); // if only declared but not innitialized, memory is allocated seperately in TDZ(Temporal Dead Zone)

// Ex 2
let d; 
console.log(d); // undefined
d = 10;
console.log(d); // 10

// Ex 3
let e;
console.log(e); //  undefined
e = 10;

// Note: let and const are not hoisted.
// Note: Const always needs to be intialized.

// const c; -- Declaration
// c = 10; -- Initialization
// console.log(c)


