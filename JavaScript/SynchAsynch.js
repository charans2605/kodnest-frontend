
// Asynchronous Ex:
 
// setTimeout(() => {
//     console.log("1. Open BMS");
// }, 3000);

// setTimeout(() => {
//     console.log("2. Search Movie");
// }, 2000);

// setTimeout(() => {
//     console.log("3. Select Seats");
// }, 5000);

// setTimeout(() => {
//     console.log("4. Booked Tickets");
// }, 1000);

// coverting Ansynchronous to Synchronous using callbacks
// Synchronous Ex:

setTimeout(() => {
    console.log("1. Open BMS");
    setTimeout(() => {
        console.log("2. Search Movie");
        setTimeout(() => {
             console.log("3. Select Seats");
             setTimeout(() => {
                console.log("4. Booked Tickets");
             }, 1000);
        }, 5000);
    }, 2000);
}, 3000);
