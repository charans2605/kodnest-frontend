// // Method 1
// function X() {
//     var a = 30;
//     function Y() {
//         console.log(a);
//     }
//     //return Y();
//     return Y;
// }
// X();

// Note: If you are 'returning' something you need to collect it with some variable or else output will not be displayed.

// Method 2
// function X() {
//     var a = 30;
//     function Y() {
//         console.log(a);
//     }
//     //return Y();
// }
// var res = X();
//console.log(res);

// HOF
// Method 3
// function X() {
//     var a = 30;
//     // inner function
//     return function Y() {
//         console.log(a);
//     }
// }
// var res = X();
// console.log(res);
// res();

// Note : Whenever we return a function inside the another function is called as HOF(High Order Function). here X is HOF.
// Note : A function return to the another function is also called as HOF. here X is HOF.


// Example 1:
// Takes function as a argument
// callback
// function greet(name) {
//     console.log(`Hello, ${name}!`);
// }   
// // HOF
// function processUser(name, callback) {
//     callback(name);
// }
// processUser("Jeeva", greet); // Output: Hello, Jeeva!

// Example 2:
// Function returns another function 
// HOF
function createMultiplier(multiplier) {
    return function (number) { // Anonymous function
        return number * multiplier;
    };
}

const double = createMultiplier(2); // Returns a function to double numbers
console.log(double(5)); // Output : 10

const triple = createMultiplier(3); // Returns a function to triple numbers
console.log(triple(5)); // Output : 15
