// Container With Most Water
const maxArea = function (arr) {
  let left = 0;
  let right = arr.length - 1;
  let maxArea = 0;

  while (left < right) {
    const height = Math.min(arr[left], arr[right]);
    const width = right - left;
    const area = height * width;
    maxArea = Math.max(maxArea, area);

    if (arr[left] < arr[right]) left++;
    else right--;
  }
  return maxArea;
};

// console.log(maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7]));
// console.log(maxArea([1, 1, 8, 8, 1, 1]));

// 3442. Maximum Difference Between Even and Odd Frequency I
const maxDifference = (str) => {
  const map = new Map();
  for (const char of str) {
    map.set(char, (map.get(char) || 0) + 1);
  }
  const arrObj = [...map.values()].reduce(
    (acc, cur) => {
      if (cur % 2 === 0) {
        acc.evenArr.push(cur);
      } else {
        acc.oddArr.push(cur);
      }
      return acc;
    },
    { evenArr: [], oddArr: [] }
  );
  if (oddArr.length === 0 || evenArr.length === 0) return 0;
  return Math.max(...arrObj.oddArr) - Math.min(...arrObj.evenArr);
};
// console.log(maxDifference("aaaaabbc")); // 3

// 1. Two Sum
const twoSum = (nums, target) => {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) return [map.get(complement), i];
    map.set(nums[i], i);
  }
};
// console.log(twoSum([2, 7, 11, 15], 13)); // [0, 1]

// 6. ZigZag Convenssion
const zigZagConversion = (s, numRows) => {
  if (numRows === 1 || s.length <= numRows) return s;

  const rows = new Array(numRows).fill("");
  let currRow = 0;
  let goingDown = false;

  for (const char of s) {
    rows[currRow] += char;
    if (currRow === 0 || currRow === numRows - 1) goingDown = !goingDown;
    currRow += goingDown ? 1 : -1;
  }

  return rows.join("");
};
// const zigzagStr=convert("PAYPALISHIRING",3); // PAHNAPLSIIGYIR
// const zigzagStr = convert("PAYPALISHIRING", 2); // PINALSIGYAHRPI
// console.log(zigzagStr);

// 15. 3Sum
const threeSum = (nums) => {
  nums = nums.sort((a, b) => a - b);
  const result = [];
  for (let i = 0; i <= nums.length; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue; // i!+j i!=k j!=k

    let left = i + 1;
    let right = nums.length - 1;

    while (left < right) {
      const sum = nums[i] + nums[left] + nums[right];
      if (sum === 0) {
        result.push([nums[i], nums[left], nums[right]]);
        left++;
        right--;
        while (left < right && nums[left] === nums[left - 1]) left++; // Duplicate triplet
        while (left < right && nums[right] === nums[right + 1]) right--; // Duplicate triplet
      } else if (sum < 0) {
        left++;
      } else {
        right--;
      }
    }
  }
  return result;
};

// const threeSumOp = threeSum([-1, 0, 1, 2, -1, -4]);
// console.log(threeSumOp)
