// 1. Open BMS - 2 sec
// 2. Select the  Movie - 3 sec
// 3. Select Seat - 5 sec
// 4. Book the tickets - 1s

const p = new Promise((resolve, reject) => {
    let app = "BMS";
    if (app === "BMS") {
        resolve();
    } else {
        reject(new Error("BMS not found"));
    }
});

p.then(() => {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Open BMS - 2 sec");
            resolve();
        }, 2000);
    });
})

.then(() => {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Select the Movie - 3 sec");
            resolve();
        }, 3000);
    });
})

.then(() => {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Select Seats - 4 sec");
            resolve();
        }, 4000);
    });
})

.then(() => {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Booked the tickets - 1 sec");
            resolve();
        }, 1000);
    });
})

.catch((e) => {
    console.log("Error", e.message);
});

// interview quetion: which is the initial state of the promises? - answer: Pending state
// Note: In javascript everything is treated as object and Promises are also treated as object.