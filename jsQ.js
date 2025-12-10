// 1. Write a JavaScript function to calculate the sum of two numbers.
// const sumOfTwo = (a, b) => a + b;
// console.log(sumOfTwo(2, 3)); // 5
// const sum = (...args) => args.reduce((acc, curr) => acc + curr, 0);
// console.log(sum(1, 2, 3, 4, 4)); // 14

// 2. Write a JavaScript program to find the maximum number in an array.
// const maxNumber = (arr) => Math.max(...arr);
// console.log(maxNumber([1, 2, 3, 4, 5])); // 5
// const maxNumber2 = (arr) =>
//   arr.reduce((acc, curr) => (acc > curr ? acc : curr));
// console.log(maxNumber2([-1, -2, -3, -4, -5])); // 5

// 3. Write a JavaScript function to check if a given string is a palindrome (reads the same forwards and backwards)
// const isPalindrom = (str) =>
//   str.toLowerCase() === str.split("").reverse().join("").toLowerCase();
// console.log(isPalindrom("abA"));

// 4. Write a JavaScript program to reverse a given string.
// const reverseString1 = (str) => str.split("").reverse().join(""); // Array.from(str), [...str] to avoid split
// console.log(reverseString1("hello")); // olleh

// const reverseString2 = (str) => {
//   let reversedStr = "";
//   for (let i = str.length - 1; i >= 0; i--) {
//     reversedStr += str[i];
//   }
//   return reversedStr;
// };
// console.log(reverseString2("hello")); // olleh

// 5. Write a JavaScript function that takes an array of numbers and returns a new array with only the even numbers.
// const getEvenNumbers = (arr) => arr.filter((e) => e % 2 === 0);
// console.log(getEvenNumbers([1, 2, 3, 4, 65, 89, 93, 42, 56, 44]));

// 6. Write a JavaScript program to calculate the factorial of a given number.
// const factorial = (() => {
//   const cache = { 0: 1, 1: 1 };
//   return (memoized = (num) => {
//     if (num in cache) return cache[num];
//     return (cache[num] = num * memoized(num - 1));
//   });
// })();
// console.log(factorial(9));
// console.log(factorial(5));

// 7. Write a JavaScript function to check if a given number is prime.
// const isPrime = (num) => {
//   if (num <= 1) return false;
//   if (num === 2 || num === 3) return true;
//   if (num % 2 === 0 || num % 3 === 0) return false;
//   const sqrt = Math.sqrt(num);
//   for (let i = 5; i <= sqrt; i += 6)
//     if (num % i === 0 || num % (i + 2) === 0) return false;
//   return true;
// };

// console.log(isPrime(0));
// console.log(isPrime(1));
// console.log(isPrime(2));
// console.log(isPrime(3));
// console.log(isPrime(4));
// console.log(isPrime(6));
// console.log(isPrime(187));

// 8. Write a JavaScript program to find the largest element in a nested array.
// const largestNumberFromNestedArr = (arr) => {
//   let maxNum = -Infinity;
//   (getMaxName = (subArr) => {
//     for (let item of subArr) {
//       if (Array.isArray(item)) getMaxName(item);
//       else maxNum = Math.max(maxNum, item);
//     }
//   })(arr);
//   return maxNum;
// };

// const largestNumberFromNestedArr = (arr) =>
//   arr
//     .flat(Infinity)
//     .reduce((acc, curr) => (acc > curr ? acc : curr), -Infinity);

// const largestNumberFromNestedArr = (arr) => {
//   const flatArr = arr.flat(Infinity);
//   return flatArr.length ? Math.max(...flatArr) : null; // Return null for empty array
// };

// console.log(
//   largestNumberFromNestedArr([
//     [10, [20, 30]],
//     [5, [100, -50], 25],
//     [15, [100, 199], 245],
//   ])
// );
// console.log(largestNumberFromNestedArr([]));

// 9. Write a JavaScript function that returns the Fibonacci sequence up to a given number of terms.
// const fibonacciSequence = (maxTerms) => {
//   if (maxTerms === 0) return [];
//   if (maxTerms === 1) return [0];
//   const sequence = [0, 1];
//   while (sequence.length < maxTerms) {
//     sequence.push(
//       sequence[sequence.length - 2] + sequence[sequence.length - 1]
//     );
//   }
//   return sequence;
// };

// const fibonacciSequence = (maxTerms) => {
//   if (maxTerms <= 0) return [];
//   if (maxTerms === 1) return [0];

//   const sequence = [0,1]

//   for (let i = 2; i < maxTerms; i++)
//     sequence[i] = sequence[i - 1] + sequence[i - 2];

//   return sequence;
// };

// const fibonacciSequence = (() => {
//   const cache = { 0: 0, 1: 1 };
//   const memoized = (num) => {
//     console.log(cache);
//     if (num in cache) return cache[num];
//     return (cache[num] = memoized(num - 1) + memoized(num - 2));
//   };
//   return (maxTerms) => Array.from({ length: maxTerms }, (_, i) => memoized(i));
// })();
// console.log(fibonacciSequence(4));
// console.log(fibonacciSequence(5));

// 10. Write a JavaScript program to convert a string to title case (capitalize the first letter of each word).
// const toTitleCase = (str) =>
//   str.toLowerCase().replace(/\b\w/g, (l) => l.toUpperCase());

// console.log(toTitleCase("hello world")); // "Hello World"
// console.log(toTitleCase("JAVASCRIPT is AWESOME")); // "Javascript Is Awesome"
// console.log(toTitleCase("  leading spaces")); // "  Leading Spaces"
// console.log(toTitleCase("multiple   spaces here")); // "Multiple   Spaces Here"

// Advanced

// 1. Implement a debounce function in JavaScript that limits the frequency of a function’s execution when it’s called repeatedly within a specified time frame.
// function debounce(func, delay) {
//   let timer;
//   return function (...args) {
//     clearTimeout(timer); // Clear any existing timer
//     timer = setTimeout(() => func.apply(this, args), delay);
//   };
// }

// // Example Usage
// const logMessage = debounce((msg) => console.log(msg), 1000);

// logMessage("Hello"); // Will execute after 1 second
// logMessage("World"); // Cancels "Hello" and executes after 1 second
// logMessage("Debounced!"); // Cancels previous and executes after 1 second

// 2. Write a function that takes an array of objects and a key, and returns a new array sorted based on the values of that key in ascending order.
// const sortByKey = (arr, key) => {
//   return arr.sort((obj1, obj2) => obj1[key] - obj2[key]);
// };

// const arr = [{ a: 2 }, { a: 1 }, { a: 7 }, { a: -9 }, { a: 189 }];
// console.log(sortByKey(arr, "a"));
/*
sort() uses an in-place sorting algorithm (modifies the original array).
It compares two elements (obj1 and obj2) at a time using the provided comparator function.
If obj1[key] - obj2[key] is:
-Negative (< 0) → obj1 is placed before obj2.
-Positive (> 0) → obj1 is placed after obj2.
-Zero (0) → Order remains unchanged.
*/
// 3. Implement a function that takes two sorted arrays and merges them into a single sorted array without using any built-in sorting functions.
// const mergeSortedArrays = (arr1, arr2) =>
//   [...arr1, ...arr2].sort((a, b) => a - b);
// console.log(mergeSortedArrays([1, 8, 9, 3, 5], [7, 9, 2, 4, 6]));

// 4. Implement a function that flattens a nested array in JavaScript, converting it into a single-level array.
// const flattenArray = (arr) =>
//   arr.reduce(
//     (acc, curr) => acc.concat(Array.isArray(curr) ? flattenArray(curr) : curr),
//     []
//   );
// const flattenArray = (arr) => arr.flat(Infinity);
// console.log(flattenArray([1, [2, [3, 4]], 5, [6, 7]])); // [1, 2, 3, 4, 5, 6, 7]

// 5. Write a function that determines if two strings are anagrams of each other
// const areAnagrams = (str1, str2) =>
//   str1.toLowerCase().split("").sort().join("") ===
//   str2.toLowerCase().split("").sort().join("");
// console.log(areAnagrams("listen", "silent")); // true

// 6. Given an array of numbers, write a function to find the largest and smallest numbers in the array.
// const findLargestAndSmallest = (arr) => {
//   const min = Math.min(...arr);
//   const max = Math.max(...arr);
//   return { min, max };
// };
// console.log(findLargestAndSmallest([1, 2, 3, 4, 5]));

// 7. Write a function that takes an array of integers as input and returns a new array with only the unique elements.
// const getUniqueElements = (arr) => [...new Set(arr)];
// const getUniqueElements = (arr) =>
//   arr.filter((item, index) => arr.indexOf(item) === index); // indexOf return first index of the item
// console.log(getUniqueElements([1, 2, 3, 4, 5, 3, 2, 1])); // [1, 2, 3, 4, 5]

// 8. Given a string, write a function to count the occurrences of each character in the string.
// const countCharacterOccurrences = (str) => {
//   const charCount = {};
//   for (const char of str) {
//     charCount[char] = (charCount[char] || 0) + 1;
//   }
//   return charCount;
// };
// console.log(countCharacterOccurrences("booeeyi")); // { h: 1, e: 1, l: 3, o: 2, w: 1, r: 1, d: 1 }

// 9. Implement a function that finds the second smallest element in an array of integers.
// const secondSmallest = (arr) => {
//   const sortedArr = [...new Set(arr)].sort();
//   return sortedArr[1] || null;
// };
// console.log(secondSmallest([1, 2, 3, 4, 5, 3, 2, 1]));
// console.log(secondSmallest([1, 1, 1]));

// 10. Write a function that generates a random alphanumeric string of a given length.
// const generateRandomString = (length) => {
//   const chars =
//     "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
//   return Array.from({ length }, () =>
//     chars.charAt(Math.floor(Math.random() * chars.length))
//   ).join("");
// };
// console.log(generateRandomString(24));

// 11. Implement a function that converts a number to its Roman numeral representation.
// const toRoman = (num) => {
//   const romanMap = [
//     { value: 1000, symbol: "M" },
//     { value: 900, symbol: "CM" },
//     { value: 500, symbol: "D" },
//     { value: 400, symbol: "CD" },
//     { value: 100, symbol: "C" },
//     { value: 90, symbol: "XC" },
//     { value: 50, symbol: "L" },
//     { value: 40, symbol: "XL" },
//     { value: 10, symbol: "X" },
//     { value: 9, symbol: "IX" },
//     { value: 5, symbol: "V" },
//     { value: 4, symbol: "IV" },
//     { value: 1, symbol: "I" },
//   ];
//   let romanNumeral = "";
//   for (const { value, symbol } of romanMap) {
//     while (num >= value) {
//       romanNumeral += symbol;
//       num -= value;
//     }
//   }
//   return romanNumeral;
// };
// console.log(toRoman(1994)); // MCMXCIV
// console.log(toRoman(58)); // LVIII
// console.log(toRoman(4)); // IV
// console.log(toRoman(2)); // II

// 12. Implement a function that returns the average value of numbers in an array.
// const calcAvg = (numbers) => {
//   const sum = numbers.reduce((a, c) => a + c, 0);
//   return sum / numbers.length;
// };
// console.log(calcAvg([1, 2, 3, 4, 5, 6, 7, 8, 9]));

// 13. Write a function that finds the second largest number in an array.
// const secondLargest = (arr) => {
//   const uniqueArr = arr
//     .filter((item, index) => arr.indexOf(item) === index)
//     .sort((a, b) => b - a);
//   return uniqueArr[1] || null;
// };
// console.log(secondLargest([1, 2, 3, 4, 5, 3, 2, 1])); // 4

// 14. Swap two numbers without using a 3rd variable.
// const swapNumbers = (a, b) => {
//   let temp = a;
//   a = b;
//   b = temp;
//   return [a, b];
// };

// const swapNumbers = (a, b) => {
//   a = a + b; // a = 15
//   b = a - b; // 15-10 = b = 5
//   a = a - b; // 15-5 = a = 10
//   return [a, b];
// };

// const swapNumbers = (a, b) => {
//   a = a ^ b; // a = 15
//   b = a ^ b; // b = 5
//   a = a ^ b; // a = 10
//   return [a, b];
// };

// const swapNumbers = (a, b) => {
//   [a, b] = [b, a];
//   return [a, b];
// };
// console.log(swapNumbers(5, 10)); // [10, 5]

// 15. Implement a function that groups elements in an array based on a given condition. For example, grouping even and odd numbers into separate arrays.
// const groupByCondition = (arr, cond) => {
//   return [arr.filter((item) => cond(item)), arr.filter((item) => !cond(item))];
// };

// console.log(...groupByCondition([1, 2, 3, 4, 5, 6], (item) => item % 2 === 0)); // [[2, 4, 6], [1, 3, 5]]
