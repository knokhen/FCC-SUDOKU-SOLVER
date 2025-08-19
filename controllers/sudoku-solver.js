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
    for (let i = row * 9; i < row * 9 + 9; i++) {
      let char = puzzleString[i];
      if (char !== "." && +char === value && i !== row * 9 + column) {
        return false;
      }
    }
    return true;
  }

  checkColPlacement(puzzleString, row, column, value) {
    let index = row * 9 + column;
    for (let i = column; i < 81; i += 9) {
      let char = puzzleString[i];
      if (char !== "." && +char === value && i !== index) {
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
        if (char !== "." && +char === value && j !== row * 9 + column) {
          return false;
        }
      }
    }
    return true;
  }

  solve(puzzleString) {
    const { length, validChar } = this.validate(puzzleString);
    if (!length || !validChar) {
      return { length, validChar };
    }
    const indexOfFirstEmpty = puzzleString.indexOf(".");
    if (indexOfFirstEmpty === -1) {
      return true;
    }
    const rowOfFirstEmpty = Math.floor(indexOfFirstEmpty / 9);
    const colOfFirstEmpty = indexOfFirstEmpty % 9;
    for (let i = 1; i < 10; i++) {
      const args = [puzzleString, rowOfFirstEmpty, colOfFirstEmpty, i];
      if (
        this.checkColPlacement(...args) &&
        this.checkRowPlacement(...args) &&
        this.checkRegionPlacement(...args)
      ) {
        puzzleString = puzzleString.split("");
        puzzleString[indexOfFirstEmpty] = `${i}`;
        puzzleString = puzzleString.join("");
        let next = this.solve(puzzleString);
        if (next === true) {
          return puzzleString;
        }
        if (typeof next === "string") {
          return next;
        }
      }
      if (i === 9) {
        return false;
      }
    }
  }
}

module.exports = SudokuSolver;
