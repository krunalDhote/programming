// Quick Sort

const quickSort = (arr) => {
  if (arr.length <= 1) return arr; // Base case for recursion

  const pivot = arr[arr.length - 1]; // Choose last element as pivot
  const left = [],
    right = [];

  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] < pivot) left.push(arr[i]);
    else right.push(arr[i]);
  }

  return [...quickSort(left), pivot, ...quickSort(right)]; // Recursively sort and merge
};

console.log(quickSort([3, 1, 4, 1, 5, 9, 2, 6]));

const bubbleSort = (arr) => {
  // for (let i = 0; i < bubbleSortAr.length; i++) {
  //   for (let j = i + 1; j < bubbleSortAr.length; j++) {
  //     if (bubbleSortAr[i] > bubbleSortAr[j]) {
  //       let temp = bubbleSortAr[i];
  //       bubbleSortAr[i] = bubbleSortAr[j];
  //       bubbleSortAr[j] = temp;
  //     }
  //   }
  // }
  let swapped;
  for (let i = 0; i < arr.length - 1; i++) {
    swapped = false;
    for (let j = 0; j < arr.length - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
      }
    }
    if (!swapped) break;
  }
  return arr;
};

console.log(bubbleSort([3, 1, 4, 1, 5, 9, 2, 6])); // Output: [1, 1, 2, 3, 4, 5, 6, 9]

const insertionSort = (arr) => {
  for (let i = 1; i < arr.length; i++) {
    let key = arr[i];
    let j = i - 1;

    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }

    arr[j + 1] = key;
  }
  return arr;
};

console.log(insertionSort([3, 1, 4, 1, 5, 9, 2, 6])); // Output: [1, 2, 3, 4, 5]
