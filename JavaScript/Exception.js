// try and catch
try
{
    console.log("Program started");
    abc();
    console.log("Program end");
}
catch (e) {
    console.log(e.message);
}

finally {
    console.log("Program closed");
}

// Division by zero

// let a = 10/0;
// console.log(a);

try {
    let a = 10/0;
    console.log(a);
}
catch(e) {
    console.log(e.message);
}

// Custom Exception
function validate(age) {
    if (age < 18) {
        throw new Error("Under Aged");
        // throw new Exception("Under Aged");
    }
    else {
        console.log("Valid Age");
    }
}   
// validate(16);
try {
    validate(16);
}
catch(e){
    console.log("Error is:", e.message);
    console.log(e.message);
}

// Note: Exception: Unexpected Event
// Note: Exception Handling: handling the unexpected event is called as Execption Handling using try-catch, throw, finally etc..

// interview quetion: which is the initial state of the promises? - answer: Pending state
// Note: In javascript everything is treated as object and Promises are also treated as object.