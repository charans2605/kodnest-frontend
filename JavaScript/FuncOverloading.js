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

// Note: function overloading - In javascript function overloading concept is not supported. But only the last declared function will be executed//
// Note: for each and every block of memory the different add() will not be pointed, same add() will be pointed so you will be getting as not a number(NaN) //

console.log();

// Possible - function overloading with help of spread operator 
console.log("Function overloading with help of spread operator");

function addd(...args) { // ...args varargs(in java called) 0 ... n  - spread operator
    let sum = 0;
    for (let num of args) {
        sum += num; // sum = sum + num;
    }
    console.log(sum);
}

addd();              //0 
addd(10,20);         //30
addd(10, 20, 30);    //60
addd(10,20,30,40);   //100

// Note: function overloading is not possible and not supported but with the help of spread oprator it is possible.//
// whenever we make use of spread operator, whatever you pass the values are collected in list, so making use of for-of loop. It is usually used for array.