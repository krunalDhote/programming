// const b = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// for (let i = 0; i < 10; i++) {
//   // block scoped i which refer to the correct I corresponding to that iteration for timeout
//   setTimeout(() => console.log(b[i]), 1000); // 1, 2, 3, 4, 5, 6, 7, 8, 9, 10
// }

// for (var i = 0; i < 10; i++) {
//   setTimeout(() => console.log(b[i]), 1000); // (10) undefined =>
// }

// for (var i = 0; i < 10; i++) {
//   ((index) => {
//     setTimeout(() => console.log(b[index]), 0);
//   })(i); // 1, 2, 3, 4, 5, 6, 7, 8, 9, 10
// }

// In JavaScript, how do you turn an Object into an Array []?
// let obj = { id: "1", name: "user22", age: "26", work: "programmer" };

// //Method 1: Convert the keys to Array using - Object.keys()
// console.log(Object.keys(obj));
// // ["id", "name", "age", "work"]

// // Method 2 Converts the Values to Array using - Object.values()
// console.log(Object.values(obj));
// // ["1", "user22r", "26", "programmer"]

// // Method 3 Converts both keys and values using - Object.entries()
// console.log(Object.entries(obj));
// //[["id", "1"],["name", "user22"],["age", "26"],["work", “programmer"]]

// Write the code to find the vowels
// const str = "Hello World";
// const findVowels = () => {
//   return str.match(/[aeiou]/gi); // ["e", "o", "o"]
//   //   return /[aeiou]/i.exec(str); // ['e', index: 1, input: 'Hello World', groups: undefined]
//   //   return /[aeiou]/i.test(str); // true
// };
// console.log(findVowels(str));

// Write the code given If two strings are anagrams of one another, then return true. "listen" → "silent"
// const wordOne = "Hello World";
// const wordTwo = "World Hello";
// isAnagram = (str1, str2) => {
//   if (str1.length !== str2.length) return false;
//   return str1.split("").sort().join("") === str2.split("").sort().join("");
// };
// console.log(isAnagram(wordOne, wordTwo)); // true

// "this" Code1
// let hero = {
//   powerLevel: 99,
//   getPower() {
//     return this.powerLevel;
//   },
// };

// let getPower = hero.getPower; // Error: Cannot access 'caller', 'callee', or 'arguments' in strict mode.
// let power = hero.getPower();

// let hero2 = { powerLevel: 42 };

// console.log(getPower()); // undefined
// console.log(power); // 99
// console.log(getPower.apply(hero2)); // 42

// Code2
// const a = function () {
//   console.log(this); //global object

//   const b = {
//     func1: function () {
//       console.log(this); // { func1 : f }
//     },
//   };

//   const c = {
//     func2: () => {
//       console.log(this); // global object
//     },
//   };

//   b.func1();
//   c.func2();
// };

// a();

// Code3
// const b = {
//   name: "Vivek",
//   f: function () {
//     var name = "ab";
//     var self = this; // value of object b
//     console.log(this.name); // Vivek
//     (function () {
//       console.log(this.name); // undefined => this referes to window (or undefined in strict mode)
//       console.log(self.name); // Vivek
//     })();
//   },
// };
// b.f();

// Code4
// const obj = {
//   // Method shorthand
//   method() {
//     console.log("Method:", this);
//   },

//   // Regular function
//   regularFunction: function () {
//     console.log("Regular Function:", this);
//   },

//   // Arrow function (doesn't bind `this`)
//   arrowFunction: () => {
//     console.log("Arrow Function:", this);
//   },

//   // Function as a property with `function` keyword
//   functionProperty: function namedFunction() {
//     console.log("Function Property:", this);
//   },

//   // Getter
//   get getter() {
//     console.log("Getter:", this);
//     return "getter"; // Just to avoid undefined assignment
//   },

//   // Setter
//   set setter(value) {
//     console.log("Setter:", this, value);
//   },

//   // Async function
//   async asyncFunction() {
//     console.log("Async Function:", this);
//   },

//   // Generator function
//   *generatorFunction() {
//     console.log("Generator Function:", this);
//     yield "done";
//   },

//   // IIFE inside the object (executed immediately)
//   iife: (function () {
//     console.log("IIFE:", this);
//     return "IIFE executed"; // Just to avoid undefined assignment
//   })(),
// };

// // Testing all functions
// obj.method(); // Method: obj
// obj.regularFunction(); // Regular Function: obj
// obj.arrowFunction(); // Arrow Function: window (or undefined in strict mode)
// obj.functionProperty(); // Function Property: obj
// console.log(obj.getter); // Getter: obj
// obj.setter = "value"; // Setter: obj, "value"
// obj.asyncFunction(); // Async Function: obj
// obj.generatorFunction().next(); // Generator Function: obj
// console.log(obj.iife); // IIFE: window (or undefined in strict mode) -> "IIFE executed"

//  var code
// var x = 23;
// (function () {
//   console.log(x); // 23
// })();

// (function () {
//   var x = 43;
//   (function random() {
//     x++;
//     console.log(x); // NaN
//     var x = 21; // hoisted to the top of the function
//   })();
// })();

// function random() {
//   var x; // x is hoisted
//   x++; // x is not a number since it is not initialized yet
//   console.log(x); // Outputs NaN
//   x = 21; // Initialization of x
// }

// obj code
// let x = {},
//   y = { name: "Ronny" },
//   z = { name: "John" };
// x[y] = { name: "Vivek" }; // {[object Object] = {name: 'Vivek'}}
// x[z] = { name: "Akki" }; // {[object Object] = {name: 'Akki'}}
// console.log(x[y]); // {name: 'Akki'}

//concat code
// (() => {
//   console.log("1" + 1); // 11
//   console.log(1 + "1"); // 11
//   console.log(1 + "+1"); // 1+1
//   console.log(1 + +"1"); // 2
//   console.log(+"1" + +"5"); // 6
//   console.log("A" - 1); // NaN
//   console.log(2 + "-2" + "2"); // 2-22
//   console.log("Hello" - "World" + 78); // NaN
//   console.log("Hello" + "78"); // Hello78
// })();

// compare
// let a = 0;
// let b = false;
// console.log(a == b); // true
// console.log(a === b); // false
// let c = null;
// let d = undefined;
// console.log(c == d); // true
// console.log(c === d); // false
// let e = NaN;
// console.log(e == c); // false
// console.log(e == d); // false

// setTimeout code
// function func1() {
//   // setTime out call after below code due to async nature of JS
//   setTimeout(() => {
//     console.log(x); // 2
//     console.log(y); // 12
//   }, 0);

//   var x = 2;
//   let y = 12;
// }
// func1();

// function func2() {
//   //   let b = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
//   // the variable i is incremented first and then checked.
//   for (var i = 0; i < 3; i++) {
//     setTimeout(() => console.log(i), 2000); // 3, 3, 3
//   }
//   //   for (var i = 0; i < 10; i++) {
//   //     setTimeout(() => console.log(b[i]), 1000); // (10) undefined => i=10
//   //   }
// }
// func2();

// (function () {
//   setTimeout(() => console.log(1), 2000);
//   console.log(2);
//   setTimeout(() => console.log(3), 0);
//   console.log(4);
// })(); // 2, 4, 3, 1
