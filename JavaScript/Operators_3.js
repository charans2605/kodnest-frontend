let a = 10;
let b = 5;
document.writeln("Arithmetic Operator");
document.writeln("<br>");
document.writeln(a+b); // 15
document.writeln("<br>");
document.writeln(a-b); //5
document.writeln("<br>");
document.writeln(a*b); //50
document.writeln("<br>");
document.writeln(a/b); //2
document.writeln("<br>");
document.writeln(a%b); //0
document.writeln("<br>");
document.writeln(a**b); //100000
document.writeln("<br>");
let x = 8;
document.writeln(x++); //8
document.writeln(x); //9
document.writeln("<br>");
let y = 4;
document.writeln(y--); //4
document.writeln(y); //3
document.writeln("<br>");
document.writeln("<br>");

document.writeln("Assignment Operator");
document.writeln("<br>");
let c = 5; // const c = 5 -- may not change the value throughout the operations //
document.writeln(c); //5
document.writeln("<br>");
document.writeln(c+=3); //c = c+3; 8 (c = 5 + 3 = 8)
document.writeln("<br>");
document.writeln(c-=3); //c = c-3; 5
document.writeln("<br>");
document.writeln(c*=3); //c = c*3; 15
document.writeln("<br>");
document.writeln(c/=3); //c = c/3; 5
document.writeln("<br>");
document.writeln(c%=3); //c = c%3; 2
document.writeln("<br>");
document.writeln("<br>");

document.writeln("Relational Operator");
document.writeln("<br>");
let m = 2;
let n = "5";
let o = "3";
document.writeln(m==n); //false
document.writeln("<br>");
document.writeln(m===n); //false - values + datatype - strictly equal
document.writeln("<br>");
document.writeln(m!=o); // true - values 
document.writeln("<br>");
document.writeln(m!==o); //true - values + datatype - strictly not equal
document.writeln("<br>");
document.writeln(m<o); //true
document.writeln("<br>"); 
document.writeln(m<=o); //true
document.writeln("<br>"); 
document.writeln(m>o); //true
document.writeln("<br>"); 
document.writeln(m>=o); //true
document.writeln("<br>"); 
document.writeln("<br>"); 

document.writeln("Logical Operator");
document.writeln("<br>");
let age = 28;
document.writeln(age > 18 && age < 30); // o/p: true
document.writeln("<br>");
document.writeln(age < 18 && age > 30); // o/p: false
document.writeln("<br>");

document.writeln("Ternary Operator");
document.writeln("<br>");
// condition ? "Exp 1 (true" : "Exp 2 (false"
let canVote = (age >= 18) ? "Yes" : "No";
document.writeln(canVote); // Output: Yes 

// to find whether num is even or odd
document.writeln("<br>");
let num = 13;
let res = (num%2==0) ? "Even" : "Odd";
document.writeln(res); //Output: Odd
document.writeln("<br>");
document.writeln("<br>");

document.writeln("Type Operator");
document.writeln("<br>");
let p = 10;
document.writeln(p);
document.writeln(typeof(p));
document.writeln("<br>");
let q = "Hello";
document.writeln(q);
document.writeln(typeof(q));
document.writeln("<br>");
let r = true;
document.writeln(r);
document.writeln(typeof(r));
document.writeln("<br>");
document.writeln("<br>");
console.log(typeof "Hello"); //o/p: String

console.log([1,2,3] instanceof Array); //o/p: true