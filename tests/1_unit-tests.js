const chai = require("chai");
const assert = chai.assert;

const Solver = require("../controllers/sudoku-solver.js");
const { puzzlesAndSolutions } = require("../controllers/puzzle-strings.js");
let solver = new Solver();

suite("Unit Tests", () => {
  test("Logic handles a valid puzzle string of 81 characters", (done) => {
    assert.isTrue(solver.validate(puzzlesAndSolutions[0][0]).length);
    done();
  });
  test("Logic handles a puzzle string with invalid characters (not 1-9 or .)", (done) => {
    assert.isNotTrue(
      solver.validate(puzzlesAndSolutions[0][0] + "a").validChar,
    );
    done();
  });
  test("Logic handles a puzzle string that is not 81 characters in length", (done) => {
    assert.isNotTrue(solver.validate(puzzlesAndSolutions[0][0] + "5").length);
    done();
  });
  test("Logic handles a valid row placement", (done) => {
    assert.isTrue(solver.checkRowPlacement(puzzlesAndSolutions[0][0], 1, 5, 9));
    done();
  });
  test("Logic handles an invalid row placement", (done) => {
    assert.isNotTrue(
      solver.checkRowPlacement(puzzlesAndSolutions[0][0], 1, 5, 2),
    );
    done();
  });
  test("Logic handles a valid column placement", (done) => {
    assert.isTrue(solver.checkColPlacement(puzzlesAndSolutions[0][0], 1, 5, 8));
    done();
  });
  test("Logic handles an invalid column placement", (done) => {
    assert.isNotTrue(
      solver.checkColPlacement(puzzlesAndSolutions[0][0], 1, 5, 2),
    );
    done();
  });
  test("Logic handles a valid region (3x3 grid) placement", (done) => {
    assert.isTrue(
      solver.checkRegionPlacement(puzzlesAndSolutions[0][0], 1, 1, 4),
    );
    done();
  });
  test("Logic handles an invalid region (3x3 grid) placement", (done) => {
    assert.isNotTrue(
      solver.checkRegionPlacement(puzzlesAndSolutions[0][0], 1, 1, 6),
    );
    done();
  });
});
