const express = require("express");
const router = express.Router();
const connection = require("../utils/database");

router.get("/", (req, res) => {
  connection.query("SELECT * FROM aboutus", (err, results) => {
    if (err) throw err;
    console.log(results);
    res.json({msg: results[0].text});
    res.render("indexAboutUs", { data: results });
  });
});

router.post("/add", (req, res) => {
  const { text } = req.body;
  const insertQuery = "INSERT INTO aboutus (text) VALUES (?)";
  connection.query(insertQuery, [text], (err, results) => {
    if (err) throw err;
    res.redirect("/aboutus");
  });
});

router.get("/delete/:id", (req, res) => {
  const aboutusId = req.params.id;
  const deleteQuery = "DELETE FROM aboutus WHERE aboutId = ?";
  connection.query(deleteQuery, [aboutusId], (err, results) => {
    if (err) throw err;
    res.redirect("/aboutus");
  });
});

router.get("/edit/:id", (req, res) => {
  const aboutusId = req.params.id;
  const selectQuery = "SELECT * FROM aboutus WHERE aboutusId = ?";
  connection.query(selectQuery, [aboutusId], (err, results) => {
    if (err) throw err;
    res.render("editAboutUs", { aboutusData: results[0] });
  });
});

router.post("/update/:id", (req, res) => {
  const aboutusId = req.params.id;
  const { text } = req.body;
  const updateQuery = "UPDATE aboutus SET text = ? WHERE aboutusId = ?";
  connection.query(updateQuery, [text, aboutusId], (err, results) => {
    if (err) throw err;
    res.redirect("/aboutus");
  });
});

module.exports = router;
