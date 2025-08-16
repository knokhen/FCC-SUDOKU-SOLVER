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
    for (let i = 0 + column; i < 81; i += 9) {
      let char = puzzleString[i];
      console.log(char);
    }
  }

  checkColPlacement(puzzleString, row, column, value) {}

  checkRegionPlacement(puzzleString, row, column, value) {}

  solve(puzzleString) {}
}

module.exports = SudokuSolver;

let test = new SudokuSolver();
test.checkRowPlacement(
  puzzlesAndSolutions[0][0],
  1,
  5,
  puzzlesAndSolutions[0][0][1 * 9 + 5],
);
