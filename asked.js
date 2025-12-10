// // 1. reverse a integer
const reverseInteger = (num) => {
  if (num < 0) return -reverseInteger(-num);
  let reversedNum = 0;
  while (num > 0) {
    reversedNum = (num % 10) + reversedNum * 10;
    num = parseInt(num / 10);
  }
  return reversedNum;
};
// console.log(reverseInteger(12345));
// console.log(reverseInteger(-23));

// // 2. Sort an array in JS
const sortArrayAsc = (arr) => arr.sort((a, b) => a - b);
// console.log(sortArrayAsc([5, 3, 10, 8, 1, 2]));

const sortArray = (arr) => {
  const sortOp = {};

  // Using the built-in sort method
  const jsSortArr = [...arr];
  jsSortArr.sort((a, b) => a - b);
  sortOp["JS-Sort-Method"] = {
    sortedArray: jsSortArr,
    timeComplexity: "O(n log n)",
  };

  // Traditional bubble sort algorithm
  const bubbleSortAr = [...arr];
  for (let i = 0; i < bubbleSortAr.length; i++) {
    for (let j = i + 1; j < bubbleSortAr.length; j++) {
      if (bubbleSortAr[i] > bubbleSortAr[j]) {
        let temp = bubbleSortAr[i];
        bubbleSortAr[i] = bubbleSortAr[j];
        bubbleSortAr[j] = temp;
      }
    }
  }
  sortOp["Bubble-Sort"] = {
    sortedArray: arr,
    timeComplexity: "O(n^2)",
  };

  return sortOp;
};
// console.log(JSON.stringify(sortArray([5, 3, 10, 8, 1, 2])));
// const sortArrayDesc = (arr) => arr.sort((a, b) => b - a);
// console.log(sortArrayDesc([5, 3, 10, 8, 1, 2]));
// console.log([1, 2, 3, 4, 5].reverse());

// 3. Print the Pattern
/* 
n=5 
* * * * *
  * * *
    * 
  * * * 
* * * * *
*/

const printPattern = (n) => {
  const half = Math.floor(n / 2);
  // for (let i = 0; i <= half; i++) {
  //   let opStr = "";
  //   for (let sp = 0; sp < i; sp++) {
  //     opStr += "  ";
  //   }
  //   for (let j = 0; j < n - 2 * i; j++) {
  //     opStr += "* ";
  //   }
  //   console.log(opStr);
  // }
  // for (let i = half - 1; i >= 0; i--) {
  //   let opStr = "";
  //   for (let sp = 0; sp < i; sp++) {
  //     opStr += "  ";
  //   }
  //   for (let j = 0; j < n - 2 * i; j++) {
  //     opStr += "* ";
  //   }
  //   console.log(opStr);
  // }

  // Top half
  for (let i = 0; i <= half; i++) {
    const spaces = "  ".repeat(i);
    const stars = "* ".repeat(n - 2 * i);
    console.log(spaces + stars.trimEnd());
  }

  // Bottom half
  for (let i = half - 1; i >= 0; i--) {
    const spaces = "  ".repeat(i);
    const stars = "* ".repeat(n - 2 * i);
    console.log(spaces + stars.trimEnd());
  }
};
// printPattern(5);

/*

1       5
  2   4
    3
  2   4
1       5 
 
*/

const generatePattern = (n) => {
  for (let i = 1; i <= n; i++) {
    let row = "";
    for (let j = 1; j <= n; j++) {
      if (i == j || n - i + 1 == j) row += j;
      else row += " ";
    }
    console.log(row);
  }
};

// generatePattern(5);

// 4. Palindrome String
const palindromStr = (str) => {
  let left = 0;
  let right = str.length - 1;
  while (left < right) {
    if (str[left] !== str[right]) return false;
    left += 1;
    right -= 1;
  }
  return true;
};
// console.log(palindromStr("madam"));
// console.log(palindromStr("hello"));
