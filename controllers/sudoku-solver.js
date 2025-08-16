const { puzzlesAndSolutions } = require("./puzzle-strings");

class SudokuSolver {
  validate(puzzleString) {
    let result = {};
    const regex = /[^0-9\.]+/;
    regex.test(puzzleString)
      ? (result.validChar = false)
      : (result.validChar = true);
    puzzleString.length !== 81
      ? (result.length = false)
      : (result.length = true);
    return result;
  }

  checkRowPlacement(puzzleString, row, column, value) {
    for (let i = column; i < 81; i += 9) {
      let char = puzzleString[i];
      if (char !== "." && +char === value) {
        return false;
      }
    }
    return true;
  }

  checkColPlacement(puzzleString, row, column, value) {
    for (let i = row * 9; i < row * 9 + 9; i++) {
      let char = puzzleString[i];
      if (char !== "." && +char === value) {
        return false;
      }
    }
    return true;
  }

  checkRegionPlacement(puzzleString, row, column, value) {
    let startRow = Math.floor(row / 3) * 3;
    let startCol = Math.floor(column / 3) * 3;
    let startIndex = startRow * 9 + startCol;

    for (let i = startIndex; i < startIndex + 19; i += 9) {
      for (let j = i; j < i + 3; j++) {
        let char = puzzleString[j];
        if (char !== "." && +char === value) {
          return false;
        }
      }
    }
    return true;
  }

  solve(puzzleString) {}
}

module.exports = SudokuSolver;

let test = new SudokuSolver();
// console.log(test.checkColPlacement(puzzlesAndSolutions[0][0], 1, 5, 8));
