// Task - Customer visits a restaurent, orders cold coffee 
// Menu = ["Latte, Cold Coffee, Esspresco"]
// order(1) -> [customer ordered cold coffee]
// Steps to order are:
// 1. start preperation - 0 sec
// 2. Add coffee powder & milk - 3 sec
// 3. Add sugar["jaggery", "sugar"] - 2 sec
// 4. Add ice & shake - 6 sec
// 5. cup size - 3sec
// 6. serve coffee - 5 sec

// consider stock available
// start program 

let stock = {
    coffee : ["Latte", "Cold Coffee", "Esspresco"],
    sugar : ["Brown", "White"],
    size : ['L', 'M', 'S'],
};


function order(coffee_Name, call_prepare) {
    console.log(`customer ordered ${stock.coffee[coffee_Name]}`);
    call_prepare();
}

function prepare() {
    console.log("start preperation");
    setTimeout(() => {
        console.log("Add milk & coffee powder");
        setTimeout(() => {
            console.log(`Add ${stock.sugar[1]} sugar`);
                setTimeout(() => {
                    console.log("Add ice & shake");
                    setTimeout(() => {
                        console.log(`cup size is : ${stock.size[1]}`);
                        setTimeout(() => {
                            console.log("Serve coffee");
                        }, 2000);
                    }, 3000);
                }, 6000);
        }, 2000);
    }, 3000);
}
order(1, prepare);

// Note: This method is called callback hell which is like greater than symbol as shown in above.
// Note: To over come this lengthy method, came up with Promises method.
// This method is called callback hell which is like greater than symbol as shown in above.
