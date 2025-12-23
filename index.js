// ____________ ES6 features _________________

let name = "Aditya";
name = "Sagar"; // In let value can change
console.log(name);

const age = 21;
// age = 29; // In const value can be changed
console.log(age);

// Normal functions
function sum(a, b) {
  console.log(a + b);
}
sum(2, 3);

// Arrow functions - it is much shorter and introduces in ES6
const mult = (a, b) => a * b;
let fa = mult(2, 3);
console.log(fa);

// Destructuring
const user = { id: 1, product: "Phone", price: 20000 };
const { product, price } = user; // we have extracted data from user
console.log(product, price);

// spread Operators
let arr = [1, 2];
let arr2 = [...arr, 3, 4];

// Rest Operators
function adds(...numbers) {
  return numbers.reduce((a, b) => a + b, 0);
}
console.log(adds(1, 4, 5, 6));

// template literals - introduces in ES6 and used for String manupulation
const str = "Aditya";
console.log(`${str} is a full Stack Developer in MediaNV `);

// import and exports
// we made a file with name math.js and we are exporing it to our home file name home.js
export default Math; // Math.js

import Math from "./Math.js"; // name.js

// __________ Aynchronous JavaScript ___________

// Callbacks VS Promises
// Callback function is passed as an argument to another function
// Promise is an object which we interact with using its methods such as then and catch

setTimeout(() => {
  console.log("Task Done");
}, 1000);
// callback hell
ca1(() => {
  ca2(() => {
    ca3(() => {
      console.log("Callback hell");
    });
  });
});

// Promise

const promise = new Promise((res, rej) => {
  setTimeout(() => {
    console.log("Data Fetched");
  }, 1000);
});

promise.then((data) => console.log(data)).catch((err) => console.log(err));

// Async && Await
// it as a modern syntax for handling asynchronous Operation without blocking the other code
async function fetchData() {
  try {
    const data = await promise;
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}
fetchData();

// ____________Event Lopp _________________

// call stack - The Call Stack is a data structure that keeps track of function calls in JavaScript.

// Web API - web APIs are features provided by the browser, not JavaScript itself, to handle asynchronous tasks.

// Microtasks vs Macrotasks - These are types of tasks waiting to be executed after the call stack is empty.
// Microtasks - Small high-priority tasks that run immediately after the call stack clears.
// Macrotasks - Larger tasks that are scheduled to run after microtasks.

// Promise Queue Vs Callback Queue
// promise Queue - it holds promise related callbacks.
// callback queue - Holds callback functions from Web APIs.

// execution example
console.log("Start");
setTimeout(() => {
  console.log("Timeout");
}, 0);
Promise.resolve().then(() => {
  console.log("Promise");
});
console.log("End");
