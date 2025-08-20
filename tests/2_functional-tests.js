const chai = require("chai");
const chaiHttp = require("chai-http");
const assert = chai.assert;
const server = require("../server");
const { puzzlesAndSolutions } = require("../controllers/puzzle-strings");

chai.use(chaiHttp);

suite("Functional Tests", () => {
  suite("POST /api/solve", () => {
    test("Solve a puzzle with valid puzzle string: POST request to /api/solve", (done) => {
      chai
        .request(server)
        .post("/api/solve")
        .send({
          puzzle: puzzlesAndSolutions[0][0],
        })
        .end((err, res) => {
          assert.equal(res.status, 200);
          assert.isObject(res.body, "response should be an object");
          assert.property(
            res.body,
            "solution",
            "response should have property solution",
          );
          assert.equal(
            res.body.solution,
            puzzlesAndSolutions[0][1],
            "solution should be correct",
          );
          done();
        });
    });
    test("Solve a puzzle with missing puzzle string: POST request to /api/solve", (done) => {
      chai
        .request(server)
        .post("/api/solve")
        .end((err, res) => {
          assert.equal(res.status, 200);
          assert.isObject(res.body, "response should be an object");
          assert.property(
            res.body,
            "error",
            "response should have property error",
          );
          assert.equal(res.body.error, "Required field missing");
          done();
        });
    });
    test("Solve a puzzle with invalid characters: POST request to /api/solve", (done) => {
      chai
        .request(server)
        .post("/api/solve")
        .send({
          puzzle: puzzlesAndSolutions[0][0] + "a",
        })
        .end((err, res) => {
          assert.equal(res.status, 200);
          assert.isObject(res.body, "response should be an object");
          assert.property(
            res.body,
            "error",
            "response should have property error",
          );
          assert.equal(res.body.error, "Invalid characters in puzzle");
          done();
        });
    });
    test("Solve a puzzle with incorrect length: POST request to /api/solve", (done) => {
      chai
        .request(server)
        .post("/api/solve")
        .send({
          puzzle: puzzlesAndSolutions[0][0] + ".",
        })
        .end((err, res) => {
          assert.equal(res.status, 200);
          assert.isObject(res.body, "response should be an object");
          assert.property(
            res.body,
            "error",
            "response should have property error",
          );
          assert.equal(
            res.body.error,
            "Expected puzzle to be 81 characters long",
          );
          done();
        });
    });
    test("Solve a puzzle that cannot be solved: POST request to /api/solve", (done) => {
      chai
        .request(server)
        .post("/api/solve")
        .send({
          puzzle:
            "1.5..2.84..63.12.7.2..5888..9..1....8.2.3674.3.7.2..9.47...8..1..16....926914.37.",
        })
        .end((err, res) => {
          assert.equal(res.status, 200);
          assert.isObject(res.body, "response should be an object");
          assert.property(
            res.body,
            "error",
            "response should have property error",
          );
          assert.equal(res.body.error, "Puzzle cannot be solved");
          done();
        });
    });
  });
  suite("POST /api/check", () => {
    test("Check a puzzle placement with all fields: POST request to /api/check", (done) => {
      chai
        .request(server)
        .post("/api/check")
        .send({
          puzzle: puzzlesAndSolutions[0][0],
          coordinate: "d4",
          value: "4",
        })
        .end((err, res) => {
          assert.equal(res.status, 200);
          assert.isObject(res.body, "response should be an object");
          assert.deepEqual(
            res.body,
            { valid: true },
            "response should have property valid be true",
          );
          done();
        });
    });
    test("Check a puzzle placement with single placement conflict: POST request to /api/check", (done) => {
      chai
        .request(server)
        .post("/api/check")
        .send({
          puzzle: puzzlesAndSolutions[0][0],
          coordinate: "d4",
          value: "2",
        })
        .end((err, res) => {
          assert.equal(res.status, 200);
          assert.isObject(res.body, "response should be an object");
          assert.deepEqual(
            res.body,
            { valid: false, conflict: ["region"] },
            "response should have property valid be false and confict array should have region",
          );
          done();
        });
    });
    test("Check a puzzle placement with multiple placement conflicts: POST request to /api/check", (done) => {
      chai
        .request(server)
        .post("/api/check")
        .send({
          puzzle: puzzlesAndSolutions[0][0],
          coordinate: "d4",
          value: "3",
        })
        .end((err, res) => {
          assert.equal(res.status, 200);
          assert.isObject(res.body, "response should be an object");
          assert.deepEqual(
            res.body,
            { valid: false, conflict: ["column", "region"] },
            "response should have property valid be false and confict array should have column and region",
          );
          done();
        });
    });
    test("Check a puzzle placement with all placement conflicts: POST request to /api/check", (done) => {
      chai
        .request(server)
        .post("/api/check")
        .send({
          puzzle: puzzlesAndSolutions[0][0],
          coordinate: "d4",
          value: "1",
        })
        .end((err, res) => {
          assert.equal(res.status, 200);
          assert.isObject(res.body, "response should be an object");
          assert.deepEqual(
            res.body,
            { valid: false, conflict: ["row", "column", "region"] },
            "response should have property valid be false and confict array should have row,column and region",
          );
          done();
        });
    });
    test("Check a puzzle placement with missing required fields: POST request to /api/check", (done) => {
      chai
        .request(server)
        .post("/api/check")
        .send({
          puzzle: puzzlesAndSolutions[0][0],
          value: "3",
        })
        .end((err, res) => {
          assert.equal(res.status, 200);
          assert.isObject(res.body, "response should be an object");
          assert.deepEqual(
            res.body,
            { error: "Required field(s) missing" },
            "response should be Required field(s) missing ",
          );
          done();
        });
    });
    test("Check a puzzle placement with invalid characters: POST request to /api/check", (done) => {
      chai
        .request(server)
        .post("/api/check")
        .send({
          puzzle: puzzlesAndSolutions[0][0] + "a",
          coordinate: "d4",
          value: "3",
        })
        .end((err, res) => {
          assert.equal(res.status, 200);
          assert.isObject(res.body, "response should be an object");
          assert.deepEqual(
            res.body,
            { error: "Invalid characters in puzzle" },
            "response should be Invalid characters in puzzle",
          );
          done();
        });
    });
    test("Check a puzzle placement with incorrect length: POST request to /api/check", (done) => {
      chai
        .request(server)
        .post("/api/check")
        .send({
          puzzle: puzzlesAndSolutions[0][0] + ".",
          coordinate: "d4",
          value: "3",
        })
        .end((err, res) => {
          assert.equal(res.status, 200);
          assert.isObject(res.body, "response should be an object");
          assert.deepEqual(
            res.body,
            { error: "Expected puzzle to be 81 characters long" },
            "response should be Expected puzzle to be 81 characters long",
          );
          done();
        });
    });
    test("Check a puzzle placement with invalid placement coordinate: POST request to /api/check", (done) => {
      chai
        .request(server)
        .post("/api/check")
        .send({
          puzzle: puzzlesAndSolutions[0][0],
          coordinate: "x4",
          value: "3",
        })
        .end((err, res) => {
          assert.equal(res.status, 200);
          assert.isObject(res.body, "response should be an object");
          assert.deepEqual(
            res.body,
            { error: "Invalid coordinate" },
            "response should be Invalid coordinate",
          );
          done();
        });
    });
    test("Check a puzzle placement with invalid placement value: POST request to /api/check", (done) => {
      chai
        .request(server)
        .post("/api/check")
        .send({
          puzzle: puzzlesAndSolutions[0][0],
          coordinate: "d4",
          value: "20",
        })
        .end((err, res) => {
          assert.equal(res.status, 200);
          assert.isObject(res.body, "response should be an object");
          assert.deepEqual(
            res.body,
            { error: "Invalid value" },
            "response should be Invalid value",
          );
          done();
        });
    });
  });
});
