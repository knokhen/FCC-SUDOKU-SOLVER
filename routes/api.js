"use strict";

const SudokuSolver = require("../controllers/sudoku-solver.js");

module.exports = function (app) {
  let solver = new SudokuSolver();

  app.route("/api/check").post((req, res) => {
    const { puzzle, coordinate, value } = req.body;
    if (!puzzle || !coordinate || !value) {
      return res.json({ error: "Required field(s) missing" });
    }
    const { length, validChar } = solver.validate(puzzle);
    if (!validChar) {
      return res.json({ error: "Invalid characters in puzzle" });
    }
    if (!length) {
      return res.json({ error: "Expected puzzle to be 81 characters long" });
    }
    const regexCoordinate = /^[A-Ia-i][1-9]$/;
    if (!regexCoordinate.test(coordinate)) {
      return res.json({ error: "Invalid coordinate" });
    }
    let numValue = +value;
    const validValue = numValue >= 1 && numValue <= 9;
    if (!validValue) {
      return res.json({ error: "Invalid value" });
    }
    const row = coordinate.split("")[0].toUpperCase().charCodeAt(0) - 65;
    const col = +coordinate.split("")[1] - 1;
    const checkColPlacement = solver.checkColPlacement(
      puzzle,
      row,
      col,
      numValue,
    );
    const checkRowPlacement = solver.checkRowPlacement(
      puzzle,
      row,
      col,
      numValue,
    );
    const checkRegionPlacement = solver.checkRegionPlacement(
      puzzle,
      row,
      col,
      numValue,
    );
    if (checkColPlacement && checkRegionPlacement && checkRowPlacement) {
      return res.json({ valid: true });
    } else {
      let conflict = [];

      if (!checkRowPlacement) {
        conflict.push("row");
      }
      if (!checkColPlacement) {
        conflict.push("column");
      }
      if (!checkRegionPlacement) {
        conflict.push("region");
      }
      return res.json({
        valid: false,
        conflict: conflict,
      });
    }
  });

  app.route("/api/solve").post((req, res) => {
    const { puzzle } = req.body;
    if (!puzzle) {
      return res.json({ error: "Required field missing" });
    }
    let { length, validChar } = solver.validate(puzzle);
    if (!validChar) {
      return res.json({ error: "Invalid characters in puzzle" });
    }
    if (!length) {
      return res.json({ error: "Expected puzzle to be 81 characters long" });
    }
    let solution = solver.solve(puzzle);
    if (solution === false) {
      return res.json({ error: "Puzzle cannot be solved" });
    }
    return res.json({ solution });
  });
};
