// method1 - no i/p & no return value
function add() {
    let a = 10
    let b = 5;
    console.log(a + b);
}
add();

// method 2 - with i/p & no return value
function sub(a, b) {  // Dynamically typed //
    console.log(a - b);
}
sub(5, 5);

//method 3 - no i/p & with return value
function mul() {  
    let a = 10;
    let b = 5;
    return a * b;
}
let res = mul();
console.log(res);

// method 4 - with i/p & with return value
function div(a, b) {
    return a / b ;
}
let result = div(40, 20);
console.log(result);

// method 4 - with i/p & with return value
function bod(a = 4, b = 2) {
    return a % b ;
}
let result2= bod();
console.log(result2);


// Other Output
// function add() {
//     let a, b;
//     return a + b ;
// }
// let res = add(10, 20);
// console.log(res);

// Note: function declaration - hoisted
// function hoisting

// function call
addd(100, 200)

//creating function
function addd(a, b) {
    console.log(a + b);
}

// Interview Note: During the run time the javascript compiler will automatically get this function declaration to the top of the function call. This process of fetching this function declaration to the top of the function call is only called as function hoisting. It works behind the scene.//