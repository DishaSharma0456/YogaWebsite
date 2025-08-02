const express = require("express");
const router = express.Router();
const connection = require("../utils/database");

router.get("/", (req, res) => {
  connection.query("SELECT * FROM user_class", (err, results) => {
    if (err) throw err;
    console.log(results);
    res.render("indexUserClass", { data: results });
  });
});

router.post("/add", (req, res) => {
  const { registrationDate, userId, classId } = req.body;
  const insertQuery = `INSERT INTO user_class (registrationDate, userId, classId) VALUES (?, ?, ?)`;
  connection.query(
    insertQuery,
    [registrationDate, userId, classId],
    (err, results) => {
      if (err) throw err;
      res.redirect("/user_class");
    }
  );
});

router.get("/delete/:id", (req, res) => {
  const userClassId = req.params.id;
  const deleteQuery = "DELETE FROM user_class WHERE userClassId = ?";
  connection.query(deleteQuery, [userClassId], (err, results) => {
    if (err) throw err;
    res.redirect("/user_class");
  });
});

router.get("/edit/:id", (req, res) => {
  const userClassId = req.params.id;
  const selectQuery = "SELECT * FROM user_class WHERE userClassId = ?";
  connection.query(selectQuery, [userClassId], (err, results) => {
    if (err) throw err;
    res.render("editUserClass", { userClassData: results[0] });
  });
});

router.post("/update/:id", (req, res) => {
  const userClassId = req.params.id;
  const { registrationDate, userId, classId } = req.body;
  const updateQuery =
    "UPDATE user_class SET registrationDate = ?, userId = ?, classId = ? WHERE userClassId = ?";
  connection.query(
    updateQuery,
    [registrationDate, userId, classId, userClassId],
    (err, results) => {
      if (err) throw err;
      res.redirect("/user_class");
    }
  );
});

module.exports = router;
