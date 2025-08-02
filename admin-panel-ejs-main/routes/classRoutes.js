
const express = require("express");
const router = express.Router();
const connection = require("../utils/database");

router.get("/", (req, res) => {
  connection.query("SELECT * FROM class", (err, results) => {
    if (err) throw err;
    console.log(results);
    res.render("indexClass", { data: results });
  });
});

router.post("/add", (req, res) => {
  const { className, description, schedule, duration, level} = req.body;
  const insertQuery = `INSERT INTO class (className, description, schedule, duration, level) VALUES (?, ?, ? , ?, ? )`;
  connection.query(
    insertQuery,
    [className, description, schedule, duration, level],
    (err, results) => {
      if (err) throw err;
      res.redirect("/class");
    }
  );
});

router.get("/delete/:id", (req, res) => {
  const classId = req.params.id;
  const deleteQuery = "DELETE FROM class WHERE classId = ?";
  connection.query(deleteQuery, [classId], (err, results) => {
    if (err) throw err;
    res.redirect("/class");
  });
});

router.get("/edit/:id", (req, res) => {
  const classId = req.params.id;
  const selectQuery = "SELECT * FROM class WHERE classId = ?";
  connection.query(selectQuery, [classId], (err, results) => {
    if (err) throw err;
    res.render("editClass", { classData: results[0] });
  });
});

router.post("/update/:id", (req, res) => {
  const classId = req.params.id;
  const { className, description, schedule, duration, level } = req.body;
  const updateQuery =
    "UPDATE class SET className = ?, description = ?, schedule = ?, duration = ?, level = ? WHERE classId = ?";
  connection.query(
    updateQuery,
    [className, description, schedule, duration, level, classId],
    (err, results) => {
      if (err) throw err;
      res.redirect("/class");
    }
  );
});

module.exports = router;


