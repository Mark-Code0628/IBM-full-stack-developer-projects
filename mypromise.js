// Creating promise 1
let myPromise1 = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("Szia első Ígéret!");
        }, 0);});

// Console log before calling the promise 1
console.log("Before calling promise1");

// Creating promise 2
let myPromise2 = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("Szia második Ígéret!");
}, 0);});

// Console log before calling the promise 2
console.log("Before calling promise2");

// Call the promise and wait for it to be resolved and then print a message. 
myPromise1.then((successMessage) => {
    console.log("From callback promise1: " + successMessage)
});
myPromise2.then((successMessage) => {
    console.log("From callback promise2: " + successMessage)
});

// Console log after calling the promise
console.log("After calling promises");