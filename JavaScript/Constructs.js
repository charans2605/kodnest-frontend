// -----------Control constructs---------------------//

// Q1 - If Statement - A student is eligible for voting if age >= 18.
let age = 21;
if (age >= 18) {
    console.log("Eligible to vote");
}

// Q2 - If-Else Statement - write a program to check if a number is positive or negative.
var num = -10;
if (num >=0 ) {
    console.log(num + " is Positive");
} else {
    console.log(num + " is Negative");
}

// Q3 - If-Else Ladder - Check if a number positive, negative, or zero.
var num = 0;
if (num > 0) {
    console.log("Positive");
} else if (num < 0) {
    console.log("Negative");
} else {
    console.log("zero");
}

// Q4 - Nested If - A student passes if marks ≥ 40. If marks ≥ 80, show "Distinction".
let marks = 85;
if (marks >= 40) {
    if (marks >= 80) {
            console.log("Distinction");
    } else {
            console.log("Pass");
    }
} else {
    console.log("Fail");
}

// Q5 - Switch case print the grade based on letter (A=Excellent, B=Good, C=Average, D=Poor).
let grade = 'C';

switch (grade) {
    case 'A' : console.log("Excellent"); break;
    case 'B' : console.log("Good"); break;
    case 'C' : console.log("Average"); break;
    case 'D' : console.log("Poor"); break;
    default : console.log("Invalid Grade");
} 

// Q6 - print the season based on months in the year (3,4,5,6 - summer) (12,1,2 - winter) (7,8 - Moonson) (9,10,11 - Sring).
let month = 11;
switch(month) {
    case 12:
    case 1:
    case 2:
       console.log("Winter");
        break;
    
    case 3:
    case 4:
    case 5:
    case 6:
        console.log("Summer");
        break;

    case 7:
    case 8:
        console.log("Moonson");
        break;

    case 9:
    case 10:
    case 11:
        console.log("Spring");
        break;
    
    default: console.log("Invalid Season");
}


console.log("<br>");
console.log("<br>");

// -----------Looping constructs---------------------//

// Q1  -  For Loop - Print the first 10 natural numbers.

for (let i = 1; i <= 10; i++) {
    console.log(i);
}

console.log("<br>");
console.log("<br>");
// Q2 - While Loop - Print numbers from 1 tp 5 using while loop.//

let i = 1;
while (i <= 5) {
    console.log(i);
    i++;
}
////////////////////////////////////////////////////////////
console.log("<br>");
console.log("<br>");
////////////////////////////////////////////////////////////

// Q3 - Do-While Loop - ATM Machine: Keep asking PIN untilthe user enters 1234.//

// let pin;
// do {
//     pin = Number(prompt("Enter PIN: "));
// }while (pin !== 1234);

// document.writeln("Access Granted!");

/////////////////////////////////////////////////////////////
console.log("<br>");
console.log("<br>");
//////////////////////////////////////////////////////////////

// Q4 - For-of loop - Print all fruits in a basket.// -- It always used for arrays. to read the array elements one by one.//
let fruits = ["Apple", "Banana", "Mango"];

for (let fruit of fruits) {
   console.log(fruit);
} 

///////////////////////////////////////////////////////
console.log("<br>");
console.log("<br>");
///////////////////////////////////////////////////////

// Q5 - For-in   -- Print all student details from an object.// when ever i have object and i need to access the object then i can make use of For-in.//

const stu = {
    name: "Charan",
    age: 21,
    marks: 99
};
for (let s in stu) {
    console.log(stu[s]); // here s is a variable to store values of stu //
    console.log(s + " -> " + stu[s]);
}

//////////////////////////////////////////////////////
console.log("<br>");
console.log("<br>");
///////////////////////////////////////////////////////

// forEach Loop - Print the squares of all numbers in an array.//
let numbers = [1,2.3,4,5];
numbers.forEach(n => {
    console.log(`Square of ${n} = ${n * n}`);
}); 

console.log("<br>");
console.log("<br>");

// ----------------- flow control modifiers -------------------//

// Break Statement - Question: stop printing when numbers reaches 3.//

for (let i = 1; i <= 5; i++) {
    if (i === 3) {
        break; // stops loop
    }
    console.log(i); 
}

/////////////////////////////////////////////////////////////
console.log("<br>");
console.log("<br>");
//////////////////////////////////////////////////////////////


// Continue Statement - Quetsion: Skip printing number 3.//

for (let i = 1; i <= 5; i++) {
    if (i === 3) {
        continue; // skips iteration
    }
    console.log(i); 
}

/////////////////////////////////////////////////////////////
console.log("<br>");
console.log("<br>");
//////////////////////////////////////////////////////////////


  function sumEvenNumbers(n) {
            let sum = 0;
            for (let i = 2; i <= n; i += 2) {
                sum += i;   
            }
            return sum;
        }
        let res = sumEvenNumbers(10);   
        console.log("Sum of Even Numbers: ", res);  

console.log("--------------------example for automation in for loop--------------------")
// example of for loop regarding automation
var amount = 100
var days = 30
var interest = 2

for (let i = 1; i <= days; i++) {
    if(i % 4 === 0){
        amount += interest
    }
    console.log("Your amount for" + i + "th day is: " + amount);
}

// Example - Remove duplicates from an array using for loop
console.log("--------------------Remove Duplicates--------------------")
var myNumbers = [1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9];
var uniqueNumbers = [];

for (let i = 0; i < myNumbers.length; i++) {                
    if (uniqueNumbers.indexOf(myNumbers[i]) === -1) {
        uniqueNumbers.push(myNumbers[i]);
    }
}
console.log("Unique Numbers: " + uniqueNumbers);


console.log("--------------------Hoisting Example--------------------")
var a;
console.log(a); // undefined
a = 10;
console.log(a); // 10

// Hoisting with let and const
let w;
console.log(w); // ReferenceError

// const j;
// console.log(j); // ReferenceError
