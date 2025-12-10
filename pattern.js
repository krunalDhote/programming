// Print the Pattern
// 1. Right Half Pyramid
/*

*
* *
* * *
* * * *
* * * * *

*/
const printRightHalfPyramid = (n) => {
  console.log("Right Half Pyramid:");
  for (let i = 0; i < n; i++) {
    opStr = "";
    for (let j = 0; j < i + 1; j++) opStr += "* ";
    console.log(opStr);
  }
};
printRightHalfPyramid(5);

// 2. Inverted Right Half Pyramid
/*

* * * * *
* * * *
* * *
* *
*

*/

const printInvertedRightHalfPyramid = (n) => {
  console.log("Inverted Right Half Pyramid:");
  for (let i = n; i > 0; i--) {
    opStr = "";
    for (let j = 0; j < i; j++) opStr += "* ";
    console.log(opStr);
  }
  //   for(let i=0;i<n;i++){
  //     let row="";
  //     for(let j=0;j<n-i;j++){
  //         row+=" * "
  //     }
  //     console.log(row)
  // }
};
printInvertedRightHalfPyramid(5);

// 3. Left Half Pyramid
/*

        *
      * *
    * * *
  * * * *
* * * * *

 */
const printLeftHalfPyramid = (n) => {
  console.log("Left Half Pyramid:");
  for (let i = 0; i < n; i++) {
    let opStr = "";
    opStr += "  ".repeat(n - 1 - i);
    for (let j = 0; j <= i; j++) opStr += "* ";
    console.log(opStr);
  }
};
printLeftHalfPyramid(5);

// 4. Inverted Left Half Pyramid
/*

* * * * *
  * * * *
    * * *
      * *
        *

*/
const printInvertedLeftHalfPyramid = (n) => {
  console.log("Inverted Left Half Pyramid:");
  for (let i = n; i >= 0; i--) {
    let opStr = "";
    opStr += "  ".repeat(n - i);
    for (let j = 0; j < i; j++) opStr += "* ";
    console.log(opStr);
  }
};
printInvertedLeftHalfPyramid(5);

// 5. Full Pyramid
/*

        * 
      * * * 
    * * * * * 
  * * * * * * * 
* * * * * * * * * 

 */
const printFullPyramid = (n) => {
  console.log("Full Pyramid:");
  for (let i = 0; i < n; i++) {
    let opStr = "";
    for (let sp = 0; sp <= Math.ceil(n / 2) - i; sp++) {
      opStr += "  ";
    }
    for (let j = 0; j < 2 * i + 1; j++) {
      opStr += "* ";
    }
    console.log(opStr);
  }
};
printFullPyramid(5);

// 6. Inverted Full Pyramid
/*

* * * * * * * * * 
  * * * * * * * 
    * * * * * 
      * * * 
        * 

*/
const printInvertedFullPyramid = (n) => {
  console.log("Inverted Full Pyramid:");
  for (let i = 0; i < n; i++) {
    let opStr = "";
    for (let sp = 0; sp < i; sp++) {
      opStr += "  ";
    }
    for (let j = 0; j < n * 2 - 2 * i - 1; j++) {
      opStr += "* ";
    }
    console.log(opStr);
  }
};
printInvertedFullPyramid(5);

// 7. Half Diamond Star
/*

*
* *
* * *
* * * *
* * * * *
* * * *
* * *
* *
*

*/
const printHalfDiamondStar = (n) => {
  console.log("Half Diamond Star:");
  for (let i = 0; i < n; i++) {
    let opStr = "";
    for (let j = 0; j <= i; j++) {
      opStr += "* ";
    }
    console.log(opStr);
  }
  for (let i = 0; i <= n; i++) {
    let opStr = "";
    for (let j = 0; j <= n - i; j++) {
      opStr += "* ";
    }
    console.log(opStr);
  }
};
printHalfDiamondStar(5);

// 8. Diamond Shape
/*

    *
   * *
  * * *
 * * * *
* * * * *
 * * * *
  * * *
   * *
    *

*/
const printDiamondShape = (n) => {
  console.log("Diamond Shape:");
  // Your Code
};
printDiamondShape(5);

// 9. Alphabet "A" using Stars
/*

  *  
 * * 
***** 
*   *
*   *

*/
const printAlphabetA = (n) => {
  console.log('Alphabet "A" using Stars:');
  // Your Code
};
printAlphabetA(5);

// 10. Solid Square
/*

* * * * *
* * * * *
* * * * *
* * * * *
* * * * *

*/
const printSolidSquare = (n) => {
  console.log("Solid Square:");
  for (let i = 0; i < n; i++) {
    let str = "";
    for (let j = 0; j < n; j++) {
      str += "* ";
    }
    console.log(str);
  }
};

// 11. Hollow Square
/*

* * * * *
*       *
*       *
*       *
* * * * *

*/
const printHollowSquare = (n) => {
  console.log("Hollow Square:");
  for (let i = 0; i < n; i++) {
    let str = "";
    for (let j = 0; j < n; j++) {
      if (i === 0 || i === n - 1 || j === 0 || j === n - 1) str += "* ";
      else str += "  ";
    }
    console.log(str);
  }
};

// 12. Hollow Rectangle
/*

* * * * * * *
*           *
*           *
* * * * * * *

*/
const printHollowRectangle = (rows, cols) => {
  console.log("Hollow Rectangle:");
  for (let i = 0; i < rows; i++) {
    let row = "";
    for (let j = 0; j < cols; j++) {
      if (i === 0 || i === rows - 1 || j === 0 || j === cols - 1) row += "* ";
      else row += "  ";
    }
    console.log(row);
  }
};
printHollowRectangle(4, 7);

// 13. Staircase Pattern
/*

      #
    # #
  # # #
# # # #

*/
const printStaircase = (n) => {
  console.log("Staircase Pattern:");
  for (let i = 0; i < n; i++) {
    let row = "";
    for (let sp = 0; sp < n - i - 1; sp++) {
      row += "  ";
    }
    for (let j = 0; j <= i; j++) {
      row += "# ";
    }
    console.log(row);
  }
};
printStaircase(4);

// 14. Triangular Alphabets
/*

A
A B
A B C
A B C D
A B C D E

*/
const printTriangularAlphabets = (n) => {
  console.log("Triangular Alphabets:");
  for (let i = 0; i < n; i++) {
    let row = "";
    for (let j = 0; j <= i; j++) {
      row += String.fromCharCode(65 + j) + " ";
    }
    console.log(row);
  }
};
printTriangularAlphabets(5);

// 15. Swastika Pattern
/*

*     * 
*     * 
* * * * * 
*     * 
*     *

*/
const printSwastika = (n) => {
  console.log("Swastika Pattern:");
  for (let i = 0; i < n; i++) {
    let row = "";
    for (let j = 0; j < n; j++) {
      if (j === 0 || j === n - 2 || i === Math.floor(n / 2)) row += "* ";
      else row += "  ";
    }
    console.log(row);
  }
};
printSwastika(5);

// 16. Circle Pattern (approx)
/*

   ***   
 *     * 
*       *
 *     * 
   ***   

*/
const printCircle = (n) => {
  console.log("Circle Pattern:");
  let r = Math.floor(n / 2);
  for (let i = 0; i < n; i++) {
    let row = "";
    for (let j = 0; j < n; j++) {
      let dist = Math.sqrt((i - r) * (i - r) + (j - r) * (j - r));
      if (dist >= r - 0.5 && dist <= r + 0.5) row += "*";
      else row += " ";
    }
    console.log(row);
  }
};
printCircle(5);

// 17. Diagonal Star
/*

*       *
  *   *
    *
  *   *
*       *

*/
const printDiagonalStar = (n) => {
  console.log("Diagonal Star Pattern:");
  for (let i = 0; i < n; i++) {
    let row = "";
    for (let j = 0; j < n; j++) {
      if (i == j || j == n - i - 1) row += "* ";
      else row += "  ";
    }
    console.log(row);
  }
};
printDiagonalStar(5);

// 18. Solid Rhombus
/*

    * * * * *
   * * * * *
  * * * * *
 * * * * *
* * * * *

*/
const printSolidRhombus = (n) => {
  console.log("Solid Rhombus:");
  for (let i = 0; i < n; i++) {
    let row = "";
    for (let sp = 0; sp < n - i - 1; sp++) row += " ";
    for (let j = 0; j < n; j++) row += "* ";
    console.log(row);
  }
};
printSolidRhombus(5);

// 19. Hollow Rhombus
/*

    * * * * *
   *       *
  *       *
 *       *
* * * * *

*/
const printHollowRhombus = (n) => {
  console.log("Hollow Rhombus:");
  for (let i = 0; i < n; i++) {
    let row = "";
    for (let sp = 0; sp < n - i - 1; sp++) row += " ";
    for (let j = 0; j < n; j++) {
      if (i === 0 || i === n - 1 || j === 0 || j === n - 1) row += "* ";
      else row += "  ";
    }
    console.log(row);
  }
};
printHollowRhombus(5);

// 20. Butterfly Pattern
/*

*       *
* *   * *
* * * * *
* *   * *
*       *

*/
const printButterfly = (n) => {
  console.log("Butterfly Pattern:");
  // Your Code
};
printButterfly(5);

// 21. Sierpinski Triangle (small)
/*

* 
* * 
*   * 
* * * * 

*/
const printSierpinskiTriangle = (n) => {
  console.log("Sierpinski Triangle:");
  // Your Code
};
printSierpinskiTriangle(4);

// 22. Diagonal Patterns
/*

\    
 \   
  \  
   \ 

*/
const printDiagonalPattern = (n) => {
  console.log("Diagonal Pattern:");
  // Your Code
};
printDiagonalPattern(5);

// 23. Arrow Pattern
/*

    *    
    *    
* * * * * 
    *    
    *    

*/
const printArrow = (n) => {
  console.log("Arrow Pattern:");
  // Your Code
};
printArrow(5);

// 24. Number Pyramid
/*

    1    
   1 2   
  1 2 3  
 1 2 3 4 
1 2 3 4 5

*/
const printNumberPyramid = (n) => {
  console.log("Number Pyramid:");
  // Your Code
};
printNumberPyramid(5);

// 25. Alphabets A to Z
/*

A
B
C
...
Z

*/
const printAlphabets = () => {
  console.log("Alphabets A to Z:");
  // Your Code
};
printAlphabets();

// 26. Reverse Character Bridge
/*

A B C D E
  B C D
    C

*/
const printReverseCharacterBridge = (n) => {
  console.log("Reverse Character Bridge:");
  // Your Code
};
printReverseCharacterBridge(5);

// 27. V Pattern
/*

*       *
 *     *
  *   *
   * *
    *

*/
const printVPattern = (n) => {
  console.log("V Pattern:");
  // Your Code
};
printVPattern(5);

// 28. Inverted V Pattern
/*

    *
   * *
  *   *
 *     *
*       *

*/
const printInvertedVPattern = (n) => {
  console.log("Inverted V Pattern:");
  // Your Code
};
printInvertedVPattern(5);

// 29. Trapezium Pattern
/*

* * * * *
  * * * * *
    * * * * *

*/
const printTrapezium = (n) => {
  console.log("Trapezium Pattern:");
  // Your Code
};
printTrapezium(3);

// 30. Numbers with Star
/*

1
2 *
3 * *
4 * * *
5 * * * *

*/
const printNumberWithStar = (n) => {
  console.log("Numbers with Star:");
  // Your Code
};
printNumberWithStar(5);

// 31. Numbers with Diamond
/*

    1
   2 2
  3 3 3
   2 2
    1

*/
const printNumberDiamond = (n) => {
  console.log("Numbers with Diamond:");
  // Your Code
};
printNumberDiamond(3);

// 32. Hourglass Pattern
/*

* * * * * 
 * * * * 
  * * * 
   * * 
    * 
   * * 
  * * * 
 * * * * 
* * * * *

*/
const printHourglass = (n) => {
  console.log("Hourglass Pattern:");
  // Your Code
};
printHourglass(5);

// 33. Inner Reducing Pattern
/*

* * * * * 
*       * 
*   *   * 
*       * 
* * * * *

*/
const printInnerReducingPattern = (n) => {
  console.log("Inner Reducing Pattern:");
  // Your Code
};
printInnerReducingPattern(5);

/*

* * * * * 
  *   *   
    *     
  *   *   
* * * * *

*/
const printHollowHourGlassPattern = (n) => {
  console.log("Hollow Hour Glass Pattern:");
  for (let i = 0; i < n; i++) {
    let row = "";
    for (let j = 0; j < n; j++) {
      if (i === j || i === 0 || i === n - 1 || i === n - j - 1) row += "* ";
      else row += "  ";
    }
    console.log(row);
  }
};
printHollowHourGlassPattern(5);
