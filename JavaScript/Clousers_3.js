function outerFunction() {
    let count = 0; // Local variable in outerFunction

    return function innerFunction() {
        count++;
        console.log(`Count is: ${count}`);
    };
}

const counter = outerFunction(); // outerFunction executes and returns innerFunction
counter(); // output: 1
counter(); // output: 2
counter(); // output: 3 