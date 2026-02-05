// Dialog Boxes

// alert
// prompt
// confirm

// alert("This is an alert")
// prompt("pls enter your name")
// confirm("are you sure")

if( 10 < 20) {
    alert("10 is less than 20");
}

// Ex2 

var women = confirm("Are you a women") 
if (women) {
    let name = prompt("Please enter your name");
    document.writeln("Hello medam." + name + "welcome to our website!");
} else {
    let name = prompt("Please enter your name");
    document.writeln("Hello Mr." + name + "welcome to our website!");
}