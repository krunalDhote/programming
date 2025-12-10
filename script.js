// Memoization

// function sum() {
//   const cached = {}; // Closures
//   console.log(cached); // {}
//   return function (a, b) {
//     const result = cached[`${a} + ${b}`] || (cached[`${a} + ${b}`] = a + b);
//     console.log(cached); // a + b: result {1 + 3: 4, 3 + 3: 6}
//     return result;
//   };
// }
// const sumNum = sum();
// console.log(sumNum(1, 3));
// console.log(sumNum(3, 3));

// const square = () => {
//   const cached = {};
//   return function (n) {
//     const result = cached[`${n}`] || (cached[`${n}`] = n * n);
//     console.log(cached); // n: result {2: 4, 5: 25}
//     return result;
//   };
// };
// const squareNum = square();
// console.log(squareNum(2));
// console.log(squareNum(5));

// const factorial = (() => {
//   const cache = { 0: 1, 1: 1 };
//   return (memoized = (num) => {
//     if (num in cache) return cache[num];
//     cache[num] = num * memoized(num - 1);
//     return cache[num];
//   });
// })();

// console.log(factorial(5)); // 120
// console.log(factorial(1)); // 1

// Recursion
// function factorial(n) {
//   if (n === 0 || n === 1) {
//     return 1;
//   }
//   return n * factorial(n - 1);
// }
// console.log(factorial(5)); // 120

// function arrSum(arr) {
//   if (!arr?.length) return 0;
//   return arr.pop() + arrSum(arr);
// }
// console.log(arrSum([56, 0, 4])); // 60

// Constructor Functions
// function Person({ name, age, gender }) {
//   this.name = name;
//   this.age = age;
//   this.gender = gender;
// }

// const p1 = new Person({
//   name: "Krunal",
//   age: 23,
//   gender: "Male",
// });
// console.log(p1); // Person {name: 'Krunal', age: 23, gender: 'Male'}
// const p2 = new Person({
//   name: "Saurabh",
//   age: 26,
//   gender: "Male",
// });
// console.log(p2); // Person {name: 'Saurabh', age: 26, gender: 'Male'}

// IIFE
// (function () {
//   console.log("IIFE");
// })();
// ((num1, num2) => console.log(num1 + num2))(5, 3); // 8
// (() => {
//   console.log("IIFE");
// })();

// Arrow functions
// function functionSum(a, b) {
//   return a + b;
// }
// console.log(functionSum(1, 2)); // 3
// const arrowSum = (a, b) => a + b;
// console.log(arrowSum(1, 2)); // 3

(() => {
  name = "Krunal";
  const obj = {
    name: "Saurabh",
    functionName: function () {
      return this.name;
    },
    arrowName: () => this.name,
  };
  console.log(obj.functionName()); // Saurabh
  console.log(obj.arrowName()); // Krunal // this from outer scope
})();

// Prototype Pattern
// console.log(Object.prototype); // It also have __proto__
// console.log(__proto__); // constructor function prototype
// class Person {
//   constructor(name) {
//     this.name = name;
//   }

//   gender(gender) {
//     console.log(this.name + " is " + gender);
//   }

//   age(age) {
//     console.log(this.name + " is " + age + " years old");
//   }
// }
// const p1 = new Person("Krunal");
// p1.gender("Male"); // Krunal is Male
// p1.age(23); // Krunal is 23 years old
// const p2 = new Person("Saurabh");
// p2.gender("Male"); // Saurabh is Male
// p2.age(26); // Saurabh is 26 years old
// // p2.superPower(); // Uncaught TypeError: p2.superPower is not a function
// class SuperPerson extends Person {
//   constructor(name) {
//     super(name);
//   }
//   superPower(power) {
//     console.log(this.name + " has " + power + " power");
//   }
// }
// const sp1 = new SuperPerson("Krunal");
// console.log(sp1.__proto__); // Person {constructor: ƒ, superPower: ƒ}
// sp1.superPower("invisible"); // Krunal has invisible power
// sp1.gender("Male"); // Krunal is Male

// const parentObj = {
//   name: "Krunal",
//   gender(gender) {
//     console.log(this.name + " is " + gender);
//   },
//   age(age) {
//     console.log(this.name + " is " + age + " years old");
//   },
// };
// const childObj1 = Object.create(parentObj);
// childObj1.age(23); // Krunal is 23 years old;
// const childObj2 = Object.create({ ...parentObj, name: "Saurabh" });
// childObj2.age(26); // Saurabh is 23 years old";
// console.log("Direct properties on child Object: ", Object.keys(childObj1)); // []
// console.log(
//   "Properties on child Object's prototype: ",
//   Object.keys(childObj1.__proto__)
// ); // ["name", "gender", "age"]

// Object Declaration or Construction
// Object
// const obj = new Object({
//   name: "Krunal",
// });
// console.log(obj); // {name: 'Krunal'}

// Using Class
// class Person {
//   constructor(name) {
//     this.name = name;
//   }
//   gender(gender) {
//     console.log(this.name + " is " + gender);
//   }
// }
// const p1 = new Person("Krunal");
// p1.gender("Male"); // Krunal is Male

// // Using Object Literal
// const parentObj = {
//   name: "Krunal",
//   age(age) {
//     console.log(this.name + " is " + age + " years old");
//   },
// };
// childObj1.age(23); // Krunal is 23 years old;

// // Using Object.create()
// const childObj1 = Object.create(parentObj);
// childObj1.age(23); // Krunal is 23 years old;

// // Using Function
// function person(name) {
//   return {
//     name: name,
//     gender: function (gender) {
//       console.log(this.name + " is " + gender);
//     },
//   };
// }
// const p2 = person("Saurabh");
// console.log(p2.gender("Male")); // Saurabh is Male

// // Object Constructor
// function Person(name) {
//   this.name = name;
//   this.gender = function (gender) {
//     console.log(this.name + " is " + gender);
//   };
// }
// const p3 = new Person("Krunal");
// p3.gender("Male"); // Krunal is Male

// Rest Parameters and Spread Operator
// const extractArgs = (...args) => console.log("Extracting arguments", args);
// extractArgs(1, 2, 3, 4, 5); // Extracting arguments [1, 2, 3, 4, 5]

// Sum Operations
// const args = [1, 2, 3, 4, 5];
// console.log("Spread operator => ", ...args); // 1 2 3 4 5

// const sumOfArgs1 = (...args) => {
//   let sum = 0;
//   for (let i = 0; i < args.length; i++) {
//     sum += args[i];
//   }
//   return sum;
// };
// console.log("for => ", sumOfArgs1(1, 2, 3, 4, 5)); // 15

// const sumOfArgs2 = (...args) => {
//   let sum = 0;
//   let i = 0;
//   while (i < args.length) {
//     sum += args[i];
//     i++;
//   }
//   return sum;
// };
// console.log("while => ", sumOfArgs2(1, 2, 3, 4, 5)); // 15

// const sumOfArgs3 = (...args) => {
//   let sum = 0;
//   for (const arg of args) {
//     sum += arg;
//   }
//   return sum;
// };
// console.log("for of => ", sumOfArgs3(1, 2, 3, 4, 5)); // 15

// const sumOfArgs4 = (...args) => {
//   let sum = 0;
//   args.forEach((arg) => (sum += arg));
//   return sum;
// };
// console.log("for each => ", sumOfArgs4(1, 2, 3, 4, 5)); // 15

// const sumOfArgs5 = (...args) => {
//   let sum = 0;
//   for (const i in args) {
//     sum += args[i];
//   }
//   return sum;
// };
// console.log("for in => ", sumOfArgs5(1, 2, 3, 4, 5)); // 15

// const sumOfArgs6 = (...args) => args.reduce((acc, curr) => acc + curr, 0);
// console.log("reduce => ", sumOfArgs6(1, 2, 3, 4, 5)); // 15

// const obj1 = { x: "Hello", y: "Bye" };
// const clonedObj1 = { ...obj1 }; // Spreads and clones obj1
// console.log(obj1); // {x: 'Hello', y: 'Bye'}

// const obj2 = { y: "Hi", z: "Yes", a: "No" };
// const mergedObj = { ...obj1, ...obj2 }; // Spreads both the objects and merges it
// console.log(mergedObj); // {x: 'Hello', y: 'Hi', z: 'Yes', a: 'No'}

// const obj3 = { a: "Hello", b: "Bye" };
// const mergedObj2 = { ...obj, b: "Hey" }; // Spreads obj3 and overrides the value of b

// Destructuring
// const classDetails = {
//   strength: 78,
//   benches: 39,
//   blackBoard: 10,
// };

// const {
//   strength: classStrength,
//   benches: classBenches,
//   blackBoard: classBlackBoard,
//   name = "Krunal",
// } = classDetails;

// console.log(classStrength); // 78
// console.log(classBenches); // 39
// console.log(classBlackBoard); // 1
// console.log(name); // Krunal

// const arr = [1, 2, 3];
// const [first, second, third, fourth = 4] = arr;
// console.log(first); // 1
// console.log(second); // 2
// console.log(third); // 3
// console.log(fourth); // 4

// Promise
// const promise = new Promise((resolve, reject) => {});
// console.log(promise); // Promise {[[PromiseState]]: 'pending', [[PromiseResult]]: undefined, Symbol(async_id_symbol): 5, Symbol(trigger_async_id_symbol): 1}

// function sumOfElements(...elements) {
//   return new Promise((resolve, reject) => {
//     if (elements.length > 6) {
//       reject("Only six elements less are allowed");
//     } else {
//       const sum = elements.reduce((sum, ele) => (sum += ele), 0);
//       resolve("Sum has been calculated: " + sum);
//     }
//   });
// }

// sumOfElements(1, 2, 3, 4, 5, 6, 7)
//   .then((result) => console.log(result))
//   .catch((error) => console.log(error)); // Only six elements less are allowed

// sumOfElements(1, 2, 3, 4)
//   .then((result) => console.log(result)) // Sum has been calculated: 10
//   .catch((error) => console.log(error))
//   .finally(() => console.log("Operation Completed")); // Operation Completed

// Resolved State
// const promise1 = new Promise((resolve, reject) => {
//   setTimeout(resolve, 300, "resolved");
// }); //will be resolved after 300ms

// const promise2 = 93; //non-promise

// const promise3 = new Promise((resolve, reject) => {
//   setTimeout(resolve, 100, "resolved2");
// }); // will be resolved after 100ms

// // All
// Promise.all([promise1, promise2, promise3])
//   .then((values) => {
//     console.log(values); // [ 'resolved', 93, 'resolved2' ]
//   })
//   .catch((err) => {
//     console.log(err);
//   });
// Promise.all([])
//   .then((values) => {
//     console.log(values); // []
//   })
//   .catch((err) => {
//     console.log(err);
//   });

// // All Setteled
// Promise.allSettled([promise1, promise2, promise3])
//   .then((values) => {
//     console.log(values); // [{"status":"fulfilled","value":"resolved"},{"status":"fulfilled","value":93},{"status":"fulfilled","value":"resolved2"}]
//   })
//   .catch((err) => {
//     console.log(err);
//   });
// Promise.allSettled([])
//   .then((values) => {
//     console.log(values); // []
//   })
//   .catch((err) => {
//     console.log(err);
//   });

// // Any
// Promise.any([promise1, promise2, promise3])
//   .then((values) => {
//     console.log(values); // 93
//   })
//   .catch((err) => {
//     console.log(err);
//   });
// Promise.any([])
//   .then((values) => {
//     console.log(values);
//   })
//   .catch((err) => {
//     console.log(err); // Error: All promises were rejected
//   });

// // Race
// Promise.race([promise1, promise2, promise3])
//   .then((values) => {
//     console.log(values); // 93
//   })
//   .catch((err) => {
//     console.log(err);
//   });
// // Race is not works with an empty array

// // Reject State
// const pro1 = new Promise((resolve, reject) => {
//   setTimeout(() => resolve("one"), 1000);
// });

// const pro2 = new Promise((resolve, reject) => {
//   setTimeout(() => resolve("two"), 2000);
// });

// const pro3 = new Promise((resolve, reject) => {
//   setTimeout(() => reject("rejected"), 3000);
// });

// const pro4 = new Promise((resolve, reject) => {
//   setTimeout(() => reject("rejected"), 1000);
// });

// // All
// Promise.all([pro1, pro2, pro3])
//   .then((values) => {
//     console.log(values);
//   })
//   .catch((error) => {
//     console.log(error); // rejected
//   });

// // All Settled
// Promise.allSettled([pro1, pro2, pro3, pro4])
//   .then((values) => {
//     console.log(values); // [{"status":"fulfilled","value":"one"},{"status":"fulfilled","value":"two"},{"status":"rejected","reason":"rejected"},{"status":"rejected","reason":"rejected"}]
//   })
//   .catch((err) => {
//     console.log(err);
//   });

// // Any
// Promise.any([pro3, pro4])
//   .then((values) => {
//     console.log(values);
//   })
//   .catch((error) => {
//     console.log(error); // AggregateError: All promises were rejected
//   });

// // Race
// Promise.race([pro3, pro4])
//   .then((values) => {
//     console.log(values);
//   })
//   .catch((error) => {
//     console.log(error); // rejected
//   });

// Prmise with Map
// const logging = (message) => console.log(`\x1b[34m${message}\x1b[0m`); // Blue
// const logRetrying = (message) => console.log(`\x1b[33m${message}\x1b[0m`); // Yellow
// const logSuccess = (message) => console.log(`\x1b[32m${message}\x1b[0m`); // Green
// const logError = (message) => console.log(`\x1b[31m${message}\x1b[0m`); // Red
// const arr = [1000, 2000, 3000, 4000, 5000];
// async function fetchUser(userId, retries = 2) {
//   return new Promise((resolve, reject) => {
//     const timeOut = arr[Math.floor(Math.random() * arr.length)];
//     logging(`🔍 Fetching User ${userId}, delay: ${timeOut}ms`);
//     setTimeout(() => {
//       if (timeOut >= 3000) {
//         resolve({ userId, data: `User ${userId} details` });
//       } else {
//         reject(new Error(`❌ Fetch failed for User ${userId}`));
//       }
//     }, timeOut);
//   }).catch(async (error) => {
//     if (retries > 0) {
//       logRetrying(
//         `🔄 Retrying Fetch for User ${userId}... Attempts left: ${retries}`
//       );
//       await new Promise((res) => setTimeout(res, 500));
//       return fetchUser(userId, retries - 1);
//     }
//     logging(`🚨 Fetching abandoned for User ${userId} after retries`);
//     throw error;
//   });
// }
// async function processPayment(user, retries = 2) {
//   return new Promise((resolve, reject) => {
//     const timeOut = arr[Math.floor(Math.random() * (4 - 0 + 1) + 0)];
//     logging(`Processing Payment for User ${user.userId}, delay: ${timeOut}ms`);
//     setTimeout(() => {
//       if (timeOut <= 3000) {
//         resolve(`Payment successful for User ${user.userId}`);
//       } else {
//         reject(new Error(`Failed to Payment for user ${user.userId}`));
//       }
//     }, timeOut);
//   }).catch(async (error) => {
//     if (retries > 0) {
//       logRetrying(
//         `🔄 Retrying Payment for User ${user.userId}... Attempts left: ${retries}`
//       );
//       await new Promise((res) => setTimeout(res, 500));
//       return processPayment(user, retries - 1);
//     }
//     logging(
//       `🚨 Fetching abandoned for Payment for User ${user.userId} after retries`
//     );
//     throw error;
//   });
// }

// const userIds = [1, 2, 3, 4, 5];

// const paymentPromises = userIds.map(async (id) => {
//   try {
//     const userDetails = await fetchUser(id); // Step 1: Fetch user (like dailySubscriptionPayment)
//     logSuccess(`✅ Fetched: ${userDetails.data}`);
//     const paymentStatus = await processPayment(userDetails); // Step 2: Process payment (like Payment.create)
//     logSuccess(`💰 ${paymentStatus}`);
//     return { status: "fulfilled", value: paymentStatus };
//   } catch (error) {
//     logError(`❌ Error for User ${id}: ${error.message}`);
//     return { status: "rejected", reason: error.message };
//   }
// });
// (async () => await Promise.all(paymentPromises))();

// Class
// function Student1(name, rollNumber, grade, section) {
//   this.name = name;
//   this.rollNumber = rollNumber;
//   this.grade = grade;
//   this.section = section;
// }
// Student1.prototype.getDetails = function () {
//   return `${this.name} has roll number ${this.rollNumber} and is in grade ${this.grade} and section ${this.section}`;
// };
// const student1 = new Student1("Krunal", 1, 10, "A");
// console.log(student1); // Student {name: 'Krunal', rollNumber: 1, grade: 10, section: 'A'}
// console.log(student1.getDetails()); // Krunal has roll number 1 and is in grade 10 and section A

// class Student2 {
//   constructor(name, rollNumber, grade, section) {
//     this.name = name;
//     this.rollNumber = rollNumber;
//     this.grade = grade;
//     this.section = section;
//   }
//   getDetails() {
//     return `${this.name} has roll number ${this.rollNumber} and is in grade ${this.grade} and section ${this.section}`;
//   }
// }
// let student2 = new Student2("Saurabh", 8, 10, "A");
// console.log(student2); // Student2 {name: 'Saurabh', rollNumber: 8, grade: 10, section: 'A'}
// console.log(student2.getDetails()); // Saurabh has roll number 8 and is in grade 10 and section A

// Generator Function
// function* generatorFunction() {
//   const obj = {
//     name: "krunal",
//     age: 23,
//   };
//   yield obj;
//   yield "World";
//   return "Done";
// }
// console.log(generatorFunction()); // generatorFunction {[[GeneratorState]]: 'suspended'}

// const generator = generatorFunction();
// console.log(JSON.stringify(generator.next())); // {value: 'Hello', done: false}
// console.log(generator.next()); // {value: 'World', done: false}
// console.log(generator.next()); // {value: 'Done', done: true}

// function* iteratorFunc() {
//   let count = 0;
//   for (let i = 0; i < 2; i++) {
//     count++;
//     yield count;
//   }
//   return count;
// }

// let iterator = iteratorFunc();
// console.log(iterator.next()); // {value:0,done:false}
// console.log(iterator.next()); // {value:1,done:false}
// console.log(iterator.next()); // {value:2,done:true}

// Map and WaekMap
// const map = new Map();
// console.log(map); // Map(0) {size:0}
// const keyString = "a string";
// const keyArr = [];
// const keyObj = {};
// const keyFunc = function () {};

// map.set("name", "Krunal");
// map.set(keyString, "value associated with 'a string'");
// map.set(keyArr, "value associated with keyArr");
// map.set(keyObj, "value associated with keyObj");
// map.set(keyFunc, "value associated with keyFunc");
// map.set(NaN, "not a number");
// console.log(map); // Map(6) {size: 6, name => Krunal, a string => value asso…a string', (0) [] => value asso…th keyArr, {} => value asso…th keyObj, ƒ () {} => value asso…h keyFunc, …}

// console.log(map.get(keyString)); // "value associated with 'a string'"
// console.log(map.get(keyArr)); // "value associated with keyArr"
// console.log(map.get(keyObj)); // "value associated with keyObj"
// console.log(map.get(keyFunc)); // "value associated with keyFunc"
// console.log(map.get(NaN)); // not a number

// console.log(map.get({})); // undefined, because keyObj !== {}
// console.log(map.get(function () {})); // undefined, because keyFunc !== function ()
// console.log(map.get([])); // undefined, because keyArr !== []
// console.log(map.entries()); // MapIterator {name => Krunal, a string => value asso…a string', (0) [] => value asso…th keyArr, {} => value asso…th keyObj, ƒ () {} => value asso…h keyFunc, …}

// map.forEach((value, key) => {
//   console.log(`${key} = ${value}`);
// }); // name = Krunal a string = value associated with 'a string' ...

// const weakMap = new WeakMap();
// console.log(weakMap); // WeakMap {}
// weakMap.set({ name: "Krunal" }, 23);
// console.log(weakMap); // WeakMap {{name: 'Krunal'} => 23}
// weakMap.set("key", "value"); // TypeError: Invalid value used as weak map key

// Set
// const set1 = new Set();
// console.log(set1); // Set(0) {size: 0}
// const set2 = new Set([2, 3, "krunal", "krunal", { set: true }]);
// set1.add(9);
// console.log(set2); // Set(4) {size: 4, 2, 3, krunal, {set: true}}
// console.log(set2.has(2)); // true
// set2.delete(2);
// console.log(set2.values()); // SetIterator {3, krunal, {set: true}}

// for (const i of set2) {
//   console.log(i); // 2 krunal {set: true}
// }

// set2.clear();
// console.log(set2); // Set(0) {size: 0}

// WeaakSet
// const weakSet = new WeakSet();
// console.log(weakSet); // WeakSet

// const obj = {
//   name: "Krunal",
//   age: 23,
// };
// weakSet.add(obj);
// console.log(weakSet); // WeakSet {{name: 'Krunal', age: 23}}

// weakSet.add(1); // TypeError: Invalid value used in weak set

// Design Pattern
// 1. Creation Design Pattern
// 1.1 Singleton Pattern
// const Config = {
//   start: () => console.log("App Started"),
//   update: () => console.log("App Updated"),
// };

// Object.freeze(Config);

// Config.start(); // App Started
// Config.update(); // App Updated

// Config.name = "Krunal"; // It is not applicable
// console.log(Config); // {start: ƒ, update: ƒ}

// class Config {
//   constructor() {}
//   start = () => console.log("App has started");
//   update = () => console.log("App has updated");
// }

// const instance = new Config();
// instance.name = "Krunal";
// console.log(instance); // Config {name: 'Krunal'}
// Object.freeze(instance);
// instance.name = "Saurabh"; // It is not applicable
// console.log(instance); // Config {name: 'Krunal'}

// 1.2 Factory Methode

// class Config {
//   constructor(name) {
//     this.name = name;
//   }
//   start = () => console.log("App has started");
//   update = () => console.log("App has updated");
// }

// const instance = new Config("Krunal");
// console.log(instance); // Config {start: ƒ, update: ƒ, name: 'Krunal'}

// function Config(name) {
//   this.name = name;
//   update = () => console.log("App has updated 1"); // static method
//   this.start = () => console.log("App has started");
//   this.stop = () => {
//     update(); // App has updated 1
//     this.update(); // App has updated 2
//     console.log("App has stopped");
//   };
// }

// // Config.update(); // TypeError: Config.update is not a function
// Config.prototype.update = () => console.log("App has updated 2");
// Config.stop = () => console.log("App has stoped");

// console.log(Config.stop); // () => console.log("App has stoped")

// const instance = new Config("Krunal");
// console.log(instance); // Config {name: 'Krunal', start: ƒ, stop: ƒ}
// instance.start(); // App has started
// instance.update(); // App has updated 2
// instance.stop(); // App has updated 1 App has updated 2 App has stopped

// instance.stop = () => console.log("App has stopped by instance"); // overide

// console.log(Config.stop()); // App has stopped undefined
// console.log(instance); // Config {name: 'Krunal', start: ƒ, stop: ƒ}
// instance.stop(); // App has stopped by instance

// 1.3 Abstract Factory Methods
// We have a class or "concrete factory" for each vehicle type
// class Car {
//   constructor() {
//     this.name = "Car";
//     this.wheels = 4;
//   }
//   turnOn = () => console.log("Chacabúm!!");
// }

// class Truck {
//   constructor() {
//     this.name = "Truck";
//     this.wheels = 8;
//   }
//   turnOn = () => console.log("RRRRRRRRUUUUUUUUUMMMMMMMMMM!!");
// }

// class Motorcycle {
//   constructor() {
//     this.name = "Motorcycle";
//     this.wheels = 2;
//   }
//   turnOn = () => console.log("sssssssssssssssssssssssssssssshhhhhhhhhhham!!");
// }

// // And and abstract factory that works as a single point of interaction for our clients
// // Given the type parameter it receives, it will call the corresponding concrete factory
// const vehicleFactory = {
//   createVehicle: function (type) {
//     switch (type) {
//       case "car":
//         return new Car();
//       case "truck":
//         return new Truck();
//       case "motorcycle":
//         return new Motorcycle();
//       default:
//         return null;
//     }
//   },
// };

// const car = vehicleFactory.createVehicle("car"); // Car { turnOn: [Function: turnOn], name: 'Car', wheels: 4 }
// const truck = vehicleFactory.createVehicle("truck"); // Truck { turnOn: [Function: turnOn], name: 'Truck', wheels: 8 }
// const motorcycle = vehicleFactory.createVehicle("motorcycle"); // Motorcycle { turnOn: [Function: turnOn], name: 'Motorcycle', wheels: 2 }

// 1.4 Builder Pattern
// // We declare our objects
// const bug1 = {
//   name: "Buggy McFly",
//   phrase: "Your debugger doesn't work with me!",
// };

// const bug2 = {
//   name: "Martiniano Buggland",
//   phrase: "Can't touch this! Na na na na...",
// };

// // These functions take an object as parameter and add a method to them
// const addFlyingAbility = (obj) => {
//   obj.fly = () => console.log(`Now ${obj.name} can fly!`);
// };

// const addSpeechAbility = (obj) => {
//   obj.saySmthg = () =>
//     console.log(`${obj.name} walks the walk and talks the talk!`);
// };

// // Finally we call the builder functions passing the objects as parameters
// addFlyingAbility(bug1);
// bug1.fly(); // output: "Now Buggy McFly can fly!"

// addSpeechAbility(bug2);
// bug2.saySmthg(); // output: "Martiniano Buggland walks the walk and talks the talk!"

// 1.5 Prototype Pattern
// // We declare our prototype object with two methods
// const enemy = {
//   attack: () => console.log("Pim Pam Pum!"),
//   flyAway: () => console.log("Flyyyy like an eagle!"),
// };

// // We declare another object that will inherit from our prototype
// const bug1 = {
//   name: "Buggy McFly",
//   phrase: "Your debugger doesn't work with me!",
// };

// // With setPrototypeOf we set the prototype of our object
// Object.setPrototypeOf(bug1, enemy);

// // With getPrototypeOf we read the prototype and confirm the previous has worked
// console.log(Object.getPrototypeOf(bug1)); // { attack: [Function: attack], flyAway: [Function: flyAway] }

// console.log(bug1.phrase); // Your debugger doesn't work with me!
// console.log(bug1.attack()); // Pim Pam Pum!
// console.log(bug1.flyAway()); // Flyyyy like an eagle!

// 2. Structural Design Patterns
// 2.1 Adapter Pattern
// // Our array of cities
// const citiesHabitantsInMillions = [
//   { city: "London", habitants: 8.9 },
//   { city: "Rome", habitants: 2.8 },
//   { city: "New york", habitants: 8.8 },
//   { city: "Paris", habitants: 2.1 },
// ];

// // The new city we want to add
// const BuenosAires = {
//   city: "Buenos Aires",
//   habitants: 3100000,
// };

// // Our adapter function takes our city and converts the habitants property to the same format all the other cities have
// const toMillionsAdapter = (city) => {
//   city.habitants = parseFloat((city.habitants / 1000000).toFixed(1));
// };

// toMillionsAdapter(BuenosAires);

// // We add the new city to the array
// citiesHabitantsInMillions.push(BuenosAires);

// // And this function returns the largest habitants number
// const MostHabitantsInMillions = () => {
//   return Math.max(...citiesHabitantsInMillions.map((city) => city.habitants));
// };

// console.log(MostHabitantsInMillions()); // 8.9

// 2.2 Decorator Pattern
// class Coffee {
//   cost() {
//     return 5;
//   }
// }

// // Decorator for adding milk
// class MilkDecorator {
//   constructor(coffee) {
//     this.coffee = coffee;
//   }

//   cost() {
//     return this.coffee.cost() + 2;
//   }
// }

// // Decorator for adding sugar
// class SugarDecorator {
//   constructor(coffee) {
//     this.coffee = coffee;
//   }

//   cost() {
//     return this.coffee.cost() + 1;
//   }
// }

// // Using decorators dynamically
// let myCoffee = new Coffee();
// myCoffee = new MilkDecorator(myCoffee);
// myCoffee = new SugarDecorator(myCoffee);

// console.log(myCoffee.cost()); // 8

// // 2.3 Facade Pattern
// class Bank {
//   verifyAccount(accountNumber) {
//     /* logic */
//   }
// }
// class PaymentGateway {
//   processPayment(amount) {
//     /* logic */
//   }
// }
// class NotificationService {
//   sendConfirmation(message) {
//     /* logic */
//   }
// }

// class PaymentFacade {
//   constructor() {
//     this.bank = new Bank();
//     this.gateway = new PaymentGateway();
//     this.notification = new NotificationService();
//   }

//   makePayment(accountNumber, amount) {
//     if (this.bank.verifyAccount(accountNumber)) {
//       this.gateway.processPayment(amount);
//       this.notification.sendConfirmation("Payment successful!");
//     }
//   }
// }

// const paymentFacade = new PaymentFacade();
// paymentFacade.makePayment("12345", 100);

// 2.4 Proxy Pattern
// class APIService {
//   fetchData(url) {
//     console.log(`Fetching data from ${url}...`);
//     return `Data from ${url}`;
//   }
// }

// class APIProxy {
//   constructor() {
//     this.apiService = new APIService();
//     this.cache = {};
//   }

//   fetchData(url) {
//     if (this.cache[url]) {
//       console.log(`Returning cached data for ${url}`);
//       return this.cache[url];
//     }

//     console.log(`Fetching new data from ${url}`);
//     const data = this.apiService.fetchData(url);
//     this.cache[url] = data;
//     return data;
//   }
// }

// const proxy = new APIProxy();
// console.log(proxy.fetchData("https://api.example.com"));
// // Fetching new data from https://api.example.com
// console.log(proxy.fetchData("https://api.example.com"));
// // Returning cached data for https://api.example.com

// 3 Behavioral Design Pattern
// 3.1 Chain of  Responsibility Pattern
// class Handler {
//   setNext(handler) {
//     this.nextHandler = handler;
//     return handler;
//   }

//   handle(request) {
//     if (this.nextHandler) {
//       return this.nextHandler.handle(request);
//     }
//     console.log("No handler found");
//   }
// }

// // Concrete Handlers
// class LowSupport extends Handler {
//   handle(request) {
//     if (request.level === "low") console.log("Handled by Low Support");
//     else super.handle(request);
//   }
// }

// class Manager extends Handler {
//   handle(request) {
//     if (request.level === "medium") console.log("Handled by Manager");
//     else super.handle(request);
//   }
// }

// class Director extends Handler {
//   handle(request) {
//     if (request.level === "high") console.log("Handled by Director");
//     else super.handle(request);
//   }
// }

// // Create Chain
// const support = new LowSupport();
// support.setNext(new Manager()).setNext(new Director());

// // Process Requests
// support.handle({ level: "medium" }); // Handled by Manager
// support.handle({ level: "high" }); // Handled by Director
// support.handle({ level: "low" }); // Handled by Low Support

// 3.2 Iterator Pattern

// // Built-In JS Iterator
// const data = ["Apple", "Banana", "Cherry"];
// const iterator = data[Symbol.iterator]();

// console.log(iterator.next().value); // Apple
// console.log(iterator.next().value); // Banana
// console.log(iterator.next().value); // Cherry
// console.log(iterator.next().value); // undefined

// Class Iterator Ecample
// class Iterator {
//   constructor(collection) {
//     this.collection = collection;
//     this.index = 0;
//   }

//   next() {
//     return this.index < this.collection.length
//       ? { value: this.collection[this.index++], done: false }
//       : { done: true };
//   }
// }

// const data = new Iterator(["A", "B", "C"]);
// console.log(data.next()); // { value: "A", done: false }
// console.log(data.next()); // { value: "B", done: false }
// console.log(data.next()); // { value: "C", done: false }
// console.log(data.next()); // { done: true }

// // iterator functions
// const numbers = [1, 2, 3, 4, 5];

// // map - transforms each item
// const doubled = numbers.map((n) => n * 2);
// console.log(doubled); // [2, 4, 6, 8, 10]

// 3.3 Observer Pattern
// Subject (Publisher)
// class Subject {
//   constructor() {
//     this.observers = []; // List of subscribers
//   }

//   subscribe(observer) {
//     this.observers.push(observer); // Add observer
//   }

//   unsubscribe(observer) {
//     this.observers = this.observers.filter((obs) => obs !== observer); // Remove observer
//   }

//   notify(data) {
//     this.observers.forEach((observer) => observer.update(data)); // Notify all
//   }
// }

// // Observer (Subscriber)
// class Observer {
//   constructor(name) {
//     this.name = name;
//   }

//   update(data) {
//     console.log(`${this.name} received: ${data}`);
//   }
// }

// // Usage
// const subject = new Subject();
// const observer1 = new Observer("Subscriber 1");
// const observer2 = new Observer("Subscriber 2");

// subject.subscribe(observer1);
// subject.subscribe(observer2);

// subject.notify("New Video Uploaded!");

// // Unsubscribing observer1
// subject.unsubscribe(observer1);

// subject.notify("Live Stream Started!");

// Temporal Dead Zone

// x = 23; // Gives reference error
// let x;

// function anotherRandomFunc() {
//   message = "Hello"; // Throws a reference error
//   let message;
// }
// anotherRandomFunc();

// Lexical Scoping Environment
// var scope = "global scope";
// function check() {
//   var scope = "local scope";
//   function f() {
//     return scope;
//   }
//   return f;
// }
// const checker = check();
// console.log(checker()); // local scope

// Reverse String

// const reverseString1 = (str) => str.split("").reverse().join(""); // Array.from(str), [...str] to avoid split

// const reverseString2 = (str) => {
//   let newStr = "";
//   for (let i = str.length - 1; i >= 0; i--) {
//     console.log(i);
//     newStr += str[i];
//   }
//   return newStr;
// };

// const reverseString3 = (str) => {
//   if (str === "") return "";
//   return reverseString3(str.slice(1)) + str[0];
// };

// const reverseString4 = (str) => {
//   const stack = str.split("");
//   let reversed = "";
//   while (stack.length) {
//     reversed += stack.pop();
//   }
//   return reversed;
// };

// const reverseString5 = (str) =>
//   str.split("").reduce((acc, curr) => curr + acc, "");

// const reverseString5 = (str) =>
//   str.split("").reduce((acc, curr) => {
//     console.log(curr, acc);
//     return (acc = curr + acc);
//   }, "");

// Deep Copy Shallo Copy
// Shallow Copy
// let obj = { name: "Alice", details: { age: 25 } };
// let obj1 = { ...obj }; // Shallow copy using spread operator
// let obj2 = Object.assign({}, obj); // Shallow copy using Object.assign
// obj1.details.age = 30;
// console.log(obj.details.age); // Output: 30 (because `details` is shared)
// obj2.details.age = 32;
// console.log(obj.details.age); // Output: 32 (because `details` is shared)

// Deep Copy
// let obj1 = { name: "Alice", details: { age: 25 } };
// let obj2 = JSON.parse(JSON.stringify(obj1)); // Deep copy

// obj2.details.age = 30;

// console.log(obj1.details.age); // Output: 25 (Original remains unchanged)

// function deepCopy(obj) {
//   const type = Object.prototype.toString.call(obj);
//   switch (type) {
//     case "[object Date]":
//       return new Date(obj);
//     case "[object RegExp]":
//       return new RegExp(obj);
//     case "[object Set]":
//       return new Set([...obj].map(deepCopy));
//     case "[object Map]":
//       return new Map([...obj.entries()].map(([k, v]) => [k, deepCopy(v)]));
//     case "[object Function]":
//       return new Function("return " + obj.toString())();
//     case "[object Array]":
//       return obj.map(deepCopy);
//     case "[object Object]":
//       return Object.fromEntries(
//         Object.entries(obj).map(([key, value]) => [key, deepCopy(value)])
//       );
//     default:
//       return obj;
//   }
// }

// Example Usage
// let obj = { name: "Alice", details: { age: 25 } };
// let obj1 = JSON.parse(JSON.stringify(obj)); // Deep copy
// obj1.details.age = 30;
// console.log(obj.details.age); // Output: 25 (Original remains unchanged)

// const obj1 = {
//   name: "Alice",
//   details: { age: 25, hobbies: ["reading", "gaming"] },
// };

// const obj2 = deepCopy(obj1);
// obj2.details.age = 30;
// obj2.details.hobbies.push("coding");

// console.log(obj1.details.age); // 25 (unchanged)
// console.log(obj1.details.hobbies); // ["reading", "gaming"] (unchanged)

// const obj = {
//   a: null, b: new Date(), c: undefined, e: Infinity, f: -Infinity,
//   g: false, h: true, i: "i", k: 23, l: {}, m: [], n: function () {},
// };
// const obj1 = deepCopy(obj);
// obj1.k = 2; // Change the value of k in obj1
// console.log(obj.k); // 23 (Original remains unchanged)
// console.log(obj1.b === obj.b); // false (Different Date objects)
// console.log(obj1.n === obj.n); // false (Different function references)
// console.log(obj1.l === obj.l); // false (Different object references)
// console.log(obj1.m === obj.m); // false (Different array references)

// Local Storage, Session Storage, Cookies
// localStorage.setItem("theme", "dark"); // Save data
// console.log(localStorage.getItem("theme")); // Retrieve data ("dark")
// localStorage.removeItem("theme"); // Delete data

// sessionStorage.setItem("formStep", "2"); // Save current form step
// console.log(sessionStorage.getItem("formStep")); // Retrieve data ("2")
// sessionStorage.removeItem("formStep"); // Delete data

// document.cookie =
//   "username=John; expires=Fri, 31 Dec 2025 23:59:59 GMT; path=/";
// console.log(document.cookie); // Output: "username=John"

// console.log(__dirname);
// console.log(__filename);
