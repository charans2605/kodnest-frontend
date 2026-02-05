// // Asynch Await
// async function BookTicket() {
    
//     // 1. Open BMS - 2s
//     await new Promise((resolve) => setTimeout(resolve, 2000));
//     console.log("Open BMS");
//     // 2. Select the Movie - 3s
//     await new Promise((resolve) => setTimeout(resolve, 3000));
//     console.log("Select the Movie");
//     // 3. Select Seats - 5s
//     await new Promise((resolve) => setTimeout(resolve, 5000));
//     console.log("Select Seats");
//     // 4. Book the tickets
//     await new Promise((resolve) => setTimeout(resolve, 1000));
//     console.log("Tickets Booked");
// }
// BookTicket();

// Note: Instead of using promise everytime, we can come up with easy method as shown in below

// Asynch Await

// function wait(ms) {
//     return new Promise((resolve) => setTimeout(resolve, ms));
// }
// async function BookTicket() {
    
//     // 1. Open BMS - 2s
//     await wait(2000);
//     console.log("Open BMS");
//     // 2. Select the Movie - 3s
//     await wait(3000);
//     console.log("Select the Movie");
//     // 3. Select Seats - 5s
//     await wait(5000);
//     console.log("Select Seats");
//     // 4. Book the tickets
//     await wait(1000);
//     console.log("Tickets Booked");
// }
// BookTicket();

// Note: program Using two cases resolve & reject methods.

function wait(ms, shouldFail = false) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (shouldFail) {
                reject(new Error("errorMsg: BMS not found"));
            } else {
                resolve();
            }
        }, ms);
    });
}

async function BookTicket(){
    try {
        await wait(2000, false);
        console.log("Open Book My Show");

        await wait(3000);
        console.log("Select Any Movie");

        await wait(4000);
        console.log("Select Seats");

        await wait(1000);
        console.log("Tickets Boooked Successfully...");
    }
    catch(er) {
        console.log(er.message);
    }

    finally {
        console.log("Close Phone");
    }
}
BookTicket();
