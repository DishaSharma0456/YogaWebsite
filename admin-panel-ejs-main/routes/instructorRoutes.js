const express = require("express");
const router = express.Router();
const connection = require("../utils/database");


router.get("/", (req, res) => {
  connection.query("SELECT * FROM instructor", (err, results) => {
    if (err) throw err;
    console.log(results);
    if (req.headers.accept && req.headers.accept.includes("application/json")) {
      res.send(results);
    }
    else{
      res.render("indexInstructor", { data: results });
    }
    
  });
});

router.post("/add", (req, res) => {
  const { instructorName, dateOfJoining, specialization, certification } = req.body;
  const insertQuery = `INSERT INTO instructor (instructorName, dateOfJoining, specialization, certification) VALUES (?, ?, ? , ?)`;
  connection.query(
    insertQuery,
    [instructorName, dateOfJoining, specialization, certification],
    (err, results) => {
      if (err) throw err;
      res.redirect("/instructor");
    }
  );
});

router.get("/delete/:id", (req, res) => {
  const instructorId = req.params.id;
  const deleteQuery = "DELETE FROM instructor WHERE instructorId = ?";
  connection.query(deleteQuery, [instructorId], (err, results) => {
    if (err) throw err;
    res.redirect("/instructor");
  });
});

router.get("/edit/:id", (req, res) => {
  const instructorId = req.params.id;
  const selectQuery = "SELECT * FROM instructor WHERE instructorId = ?";
  connection.query(selectQuery, [instructorId], (err, results) => {
    if (err) throw err;
    res.render("editInstructor", { instructorData: results[0] });
  });
});

router.post("/update/:id", (req, res) => {
  const instructorId = req.params.id;
  const { instructorName, dateOfJoining, specialization, certification } = req.body;
  const updateQuery =
    "UPDATE instructor SET instructorName = ?, dateOfJoining = ?, specialization = ?, certification = ? WHERE instructorId = ?";
  connection.query(
    updateQuery,
    [instructorName, dateOfJoining, specialization, certification, instructorId],
    (err, results) => {
      if (err) throw err;
      res.redirect("/instructor");
    }
  );
});

module.exports = router;
