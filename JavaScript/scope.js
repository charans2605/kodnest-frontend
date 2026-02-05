// Global scope
var a = 10; // It is Global scope because it can be initialized outside the function

function outer() {
    console.log("Outer function");
    // local scope
    var b = 20;
    function inner() {
        console.log("Inner function");
        //blocked scope
        let c = 30;   // c can only access the o/p within this func
        console.log(a); // 10 - golobal scope
        console.log(b); // 20 - local scope
        console.log(c); // 30  - blocked scope
    }
    inner();
    console.log(a); // 10
    console.log(b); // 20
    console.log(c); // error
}   
    // console.log(a); // 10
    // console.log(b); // error
    // console.log(c); // error
outer();