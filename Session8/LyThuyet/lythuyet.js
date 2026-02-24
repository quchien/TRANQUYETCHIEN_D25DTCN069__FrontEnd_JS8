const sum = (a, b) => {
    return a + b;
};

console.log("sum = ", sum(10, 20));

function greet(name) {
    return `hello $(name)`;
}

function processUserInput(callBack) {
    const name = "RE";
    console.log(callBack(name));
}

processUserInput(greet); // hello RE

// ham ta ve 1 ham khac
function multiplyBy(x) {
    return function (y) {
        return x * y;
    };
}

const double = multiplyBy(2);

console.log(double(5)); // 10

// CallBack
function sayHello(name) {
    console.log("Hello " + name);
}

function processUser(callBack) {
    // callBack <=>
        let name = "RE";
    callBack(Name);
}

processUser(sayHello);