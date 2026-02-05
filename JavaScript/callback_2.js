// Function as a parameter to another
// Example of callback function

// function x(callback_y) {
//     console.log("This is x, completed.");
//     callback_y();
// }
// // callback fuction
// function y() {
//     console.log("This is y");
// }
// x(y);   

// Real time example 1
// HOF(Waiter)
// function waiter(callback_pasta, callback_coffee) {
//     console.log("Welcome to our restaurant!");
//     console.log("Order Please...");
//     callback_coffee();
//     callback_pasta();
// }
//  function coffee() {
//     console.log("coffee is ready to be served!");
//  }
//  function pasta() {
//     console.log("pasta is ready to be served!");
//  }
//  waiter(pasta, coffee);
//  console.log("Order Completed! Enjoy your meal")


// Real time example 2 Method 1
// HOF(Waiter)
// function waiter(OrderCallback) {
//     console.log("waiter: Welcome to our restaurant!");
//     console.log("waiter: Taking your order....");
 
//     // Execute the callback (customer's order)
//     OrderCallback();
//     console.log("waiter: order is being processed and served!");
// }
// // callback function (customer orders).
// function orderPizza() {
//     console.log("Customer: I would like a Pizza, Pizza Ready!");
// }
// function orderPasta() {
//     console.log("Customer: I would like a Pasta, Pasta Ready!");
// }
// function orderCoffee() {
//     console.log("Customer: I would like a Coffee, Coffee Ready!");
// }

// // use HOF with different callbacks
// waiter(orderPizza);
// console.log(".....");
// waiter(orderPasta);
// console.log(".....");
// waiter(orderCoffee);


// Real time example 2 Method 2
// HOF(Waiter)
function waiter(OrderCallbacks) {
    console.log("waiter: Welcome to our restaurant!");
    console.log("waiter: Taking your order....");
 
    // Loop through multiple customer's orders
    OrderCallbacks.forEach(order => {
        order();     // Execute each callback (customer's order)
    });
    console.log("waiter: order is being processed and served!");
}
// callback function (customer orders).
function orderPizza() {
    console.log("Customer: I would like a Pizza, Pizza Ready!");
}
function orderPasta() {
    console.log("Customer: I would like a Pasta, Pasta Ready!");
}
function orderCoffee() {
    console.log("Customer: I would like a Coffee, Coffee Ready!");
}

// use HOF with different callbacks
// place multiple orders
waiter([orderPizza, orderPasta, orderCoffee]); // pass it only through arrays


