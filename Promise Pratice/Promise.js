
        // 1. Promise creation
let myPromise = new Promise((resolve, reject) => {
    let success = true; // simulation

    if(success){
        resolve("Operation successful!"); // success
    } else {
        reject("Operation failed!"); // failure
    }
});

// 2. Handling result
myPromise
    .then(result => {
        console.log("Then:", result); // success case
    })
    .catch(error => {
        console.log("Catch:", error); // failure case
    })
    .finally(() => {
        console.log("Finally: Always runs");
    });

//3.Promise.all with 3 Promises
    // 1.Promise One
function promiseOne() {
    return new Promise((resolve, reject) => {
        let success = false; // try false to test reject
        if(success){
            resolve("Promise One Success");
        } else {
            reject("Promise One Failed");
        }
    });
}

// 2.Promise Two
function promiseTwo() {
    return new Promise((resolve, reject) => {
        let success = false; // try true to test resolve
        if(success){
            resolve("Promise Two Success");
        } else {
            reject("Promise Two Failed");
        }
    });
}

// 3.Promise Three
function promiseThree() {
    return new Promise((resolve, reject) => {
        let success = true; // try false to test reject
        if(success){
            resolve("Promise Three Success");
        } else {
            reject("Promise Three Failed");
        }
    });
}

// -------------------
// Single Promise handling
promiseOne()
    .then(result => console.log("Then One:", result))
    .catch(error => console.log("Catch One:", error));

promiseTwo()
    .then(result => console.log("Then Two:", result))
    .catch(error => console.log("Catch Two:", error));

promiseThree()
    .then(result => console.log("Then Three:", result))
    .catch(error => console.log("Catch Three:", error));

// -------------------
// Promise.all
 Promise.all([promiseOne(), promiseTwo(), promiseThree()])
    .then(results => console.log("All results:", results))
    .catch(error => console.log("All Error:", error));

// -------------------
// Promise.race
Promise.race([promiseOne(), promiseTwo(), promiseThree()])
    .then(firstResult => console.log("Race first finished:", firstResult))
    .catch(error => console.log("Race Error:", error));

