const express = require("express");
const router = express.Router();
const connection = require("../utils/database");

router.get("/", (req, res) => {
  connection.query("SELECT * FROM contact", (err, results) => {
    if (err) throw err;
    console.log(results);
    res.render("indexContact", { data: results });
  });
});

router.post("/add", (req, res) => {
  const { email, message, name } = req.body;
  const insertQuery = `INSERT INTO contact (email, message, name) VALUES (?, ?, ?)`;
  connection.query(
    insertQuery,
    [email, message, name],
    (err, results) => {
      if (err) throw err;
      res.redirect("/contact");
    }
  );
});

router.get("/delete/:id", (req, res) => {
  const rowId = req.params.id;
  const deleteQuery = "DELETE FROM contact WHERE rowId = ?";
  connection.query(deleteQuery, [rowId], (err, results) => {
    if (err) throw err;
    res.redirect("/contact");
  });
});

router.get("/edit/:id", (req, res) => {
  const rowId = req.params.id;
  const selectQuery = "SELECT * FROM contact WHERE rowId = ?";
  connection.query(selectQuery, [rowId], (err, results) => {
    if (err) throw err;
    res.render("editContact", { rowData: results[0] });
  });
});

router.post("/update/:id", (req, res) => {
  const rowId = req.params.id;
  const { email, message, userId } = req.body;
  const updateQuery =
    "UPDATE contact SET email = ?, message = ?, name = ? WHERE rowId = ?";
  connection.query(
    updateQuery,
    [email, message, name, rowId],
    (err, results) => {
      if (err) throw err;
      res.redirect("/contact");
    }
  );
});

module.exports = router;
