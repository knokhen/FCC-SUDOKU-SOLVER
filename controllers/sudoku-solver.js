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

  checkRegionPlacement(puzzleString, row, column, value) {}

  solve(puzzleString) {}
}

module.exports = SudokuSolver;

let test = new SudokuSolver();
console.log(test.checkColPlacement(puzzlesAndSolutions[0][0], 1, 5, 8));
