// []  brackets
let num = [1, 2, 3];
console.log(num);

// Constructor - new keyword
let colors = new Array("red", "pink", "blue", "green");
console.log(colors);

//Array method
console.log("--------------------Push method--------------------")
console.log("push: Adds new items to the end of an array");

colors.push("white"); // Last position
console.log(colors);

console.log("--------------------unshift method--------------------")
console.log("unshift: Adds new items to the beginning of an array");

colors.unshift("orange"); // Starting position
console.log(colors);
console.log(colors[4]);

console.log("--------------------Pop method--------------------")
console.log("pop: Removes the last item from an array");

colors.pop(); // last position deleted
console.log(colors);   

console.log("--------------------shift method--------------------")
console.log("shift: Removes the first item from an array");

colors.shift(); // starting position deleted
console.log(colors);

console.log("--------------------New Array--------------------")
console.log("--------------------splice method--------------------")
let color = new Array("red", "pink", "blue", "green", "yellow");
console.log(color);
//array.splice(start index, deleteCount, item1, item2,..);
console.log("splice: Adds/Removes items to/from an array, and returns the removed item(s).");

color.splice(2,2, "black", "orange");
console.log(color);

console.log("Example 2:");
let numbers = [0, 1, 2, 3, 4, 5, 6, 7, 8];
let replace = numbers.splice(4, 1, "four");
let add = numbers.splice(9, 0, 9); // adding 9 at index 9
console.log(numbers);
let remove = numbers.splice(0, 3); // removing 3 items from index 0
console.log(numbers);

console.log("--------------------Concat method--------------------")
console.log("concat(): Joins two or more arrays, and returns a copy of the joined arrays.");
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let arr3 = arr1.concat(arr2);
console.log(arr3);

console.log("Example 2:");
let scores1 = [10, 20, 30];
let players1 = ["virat", "dhoni", "rohit"];
let game1 = scores1.concat(players1);
console.log(game1);

console.log("--------------------Join method--------------------")
console.log("join(): Joins all items of an array into a string.");
let fruits = ["Banana", "Orange", "Apple", "Mango"];
let fruitString = fruits.join("");
console.log(fruitString);
let fruitString1 = fruits.join(",");
console.log(fruitString1);

console.log("--------------------Slice method--------------------")
console.log("slice(): Selects a part of an array, and returns the new array.");
let animals = ["ant", "bison", "camel", "duck", "elephant"];
let sliced = animals.slice(2, 4);
console.log(sliced);
console.log(animals);

console.log("example 2:");
let students = ["ram", "sham", "raj", 10, 15, 20, 25, 30];
let studentSlice = students.slice(1, 5);
console.log(studentSlice);
console.log(students);

console.log("--------------------IndexOf method--------------------")
console.log("indexOf(): Returns the first index at which a given element can be found in the array, or -1 if it is not present.");
let veggies = ["carrot", "tomato", "potato", "cabbage", "onion"];
let index = veggies.indexOf("potato");
console.log(index);
let index1 = veggies.indexOf("beans");
console.log(index1);

console.log("example 2:");
let Students = ["ram", "charan", "rajesh", "arun", "jeevan"];

var newStudent = Students.indexOf("sathish")

if (newStudent === -1) {
    Students.push("sathish");
} 

console.log(Students);

console.log("--------------------forEach method--------------------")
console.log("forEach(): Calls a function for each array element.");
let city = ["chennai", "bangalore", "hyderabad", "mumbai"];
city.forEach(function(cit) {
    console.log(cit);
}
);

// Callback function:  a function passed into another function as an argument, which is then invoked inside the outer function to complete some kind of routine or action.
// Callback function: a function called as a parameter inside another function or a method is called a callback function.

console.log("example 2:");
let scores = [10, 20, 30, 40, 50];
let studentScores = ["Charan", "Ramesh", "Suresh", "Rajesh", "Mahesh"]; 

// Note: when we use forEach method, we can't use break and continue statements.
// Note: forEach method doesn't return any value.
// Note: when we use forEach method, a parameter used in the callback function represents each element of the array. the parameter travels on each element of the array.

studentScores.forEach(function(name, index) {
    console.log(name + ": " + (index + 1));
});

scores.forEach(function(score) {
    console.log(score * 2);
});

console.log("--------------------Multi dimensional arrays--------------------")

let stud = ["charan", "rajesh", "suresh"];
let marks =[
    [10, 20, 30],
    [40, 50, 60, 70],
    [80, 90],
    [100, 110, 120, 140]
]
console.log(marks[1]);
console.log(marks[2][1]);