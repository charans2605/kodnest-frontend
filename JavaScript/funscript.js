// function overloading - In javascript function overloading concept is not supported
// function with same name but different number of parameters
function add(){
console.log(5+5);// @ parameters
}
function add(a,b){
console.log(a+b);// 2 parameters
}
function add(a,b,c) {
console.log(a+b+c);// 3 parameters
}
function add(a,b,c,d) {
console.log(a+b+c+d);//4 parameters
}
add(); //0 paгa - 10
add(10,20); // 2 para 30
add(10, 20, 30); // 3 para 60
add(10,20,30,40); // 4 para -100

// Note: function overloading - In javascript function overloading concept is not supported.//
// Note: for each and every block of memory the different add() will not be pointed, same add() will be pointed so you will be getting as not a number(NaN) //

// function square() {
//     let c = 2;
//     let d = 3;
//     let res = c**d;
//     console.log(res);
// }
// square();

function square(num) {
    return num * num;
}
let res = square(5);
console.log(res);

function greet(name, age) {
    return `Hello name is : ${name} and Age is ${age}!`;
}
console.log(greet("Babu", 54));
console.log(greet("Bob", 51));

// Different Ways of Declaring Functions in Javascript //
// 1. Function Declaration/Creation - always hoisted

function squir(num) {
    return num * num;
}
let resut = squir(5);
console.log(resut);

// 2. Function Expression - not hoisted --> Ref Error Cannot access 'sqr' before initialization //

// let resultt = sqr(6);
// console.log(resultt);
let sqr = function(num) {
    return num * num;
}
let resultt = sqr(6);
console.log(resultt);

// 3. Arrow Function => -- not hoisted
// In this function the symbol '=>' is used to indicate or define the function  and num * num is directly defined inside the function.//
let sq = num => num * num;
console.log(sq(7));

// multiple parameters
const multiply = (a, b) => a * b;
console.log(multiply(2, 3));
console.log(multiply(7, 5));

// without parameters
const greeting = () => "Hello, World!";
console.log(greeting()); // o/p: Hello, World!