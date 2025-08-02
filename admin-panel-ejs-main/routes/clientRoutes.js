const express = require("express");
const router = express.Router();
const connection = require("../utils/database");


router.get("/", (req, res) => {
  connection.query("SELECT * FROM clients", (err, results) => {
    if (err) throw err;
    console.log(results);
    res.render("indexClients", { data: results });
  });
});

// router.post("/add", (req, res) => {
//   const {userName, email, password,firstName, lastName, address, address2, city, state } = req.body;

//   const insertQuery = `
//   INSERT INTO clients (userName, email, password,firstName, lastName, address, address2, city, state)
//   VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
// `;
//   connection.query(
//     insertQuery,
//     [userName, email, password,firstName, lastName, address, address2, city, state],

//     (err, results) => {
//       if (err) throw err;
//       console.log("sucess");
//       res.redirect("/clients");
//     }
//   );
// });
router.post("/add", (req, res) => {
  const { userName, email, password, firstName, lastName, address, address2, city, state } = req.body;

  const insertQuery = `
    INSERT INTO clients (userName, email, password, firstName, lastName, address, address2, city, state)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  connection.query(
    insertQuery,
    [userName, email, password, firstName, lastName, address, address2, city, state],
    (err, results) => {
      if (err) {
        console.error("Error inserting data:", err);
        return res.status(500).send("Internal Server Error");
      }

      console.log("Success");
      res.redirect("/clients");
    }
  );
});


router.get("/delete/:id", (req, res) => {
  const clientId = req.params.id;
  const deleteQuery = "DELETE FROM clients WHERE clientId = ?";
  connection.query(deleteQuery, [clientId], (err, results) => {
    if (err) throw err;
    res.redirect("/clients");
  });
});

router.get("/edit/:id", (req, res) => {
  const clientId = req.params.id;
  const selectQuery = "SELECT * FROM clients WHERE clientId = ?";
  connection.query(selectQuery, [clientId], (err, results) => {
    if (err) throw err;
    res.render("editClients", { clientData: results[0] });
  });
});

// router.post("/update/:id", (req, res) => {
//   const clientId = req.params.id;
//   const { clientName, email, password, firstName, lastName, address, address2, city, state } = req.body;
//   const updateQuery =
//     "UPDATE clients SET clientName = ?, email = ?, password = ?, firstName = ?, lastName = ?, address = ?, address2 = ?, city = ?, state = ? WHERE clientId = ?";
//   connection.query(
//     updateQuery,
//     [clientName, email, password, firstName, lastName, address, address2, city, state, clientId],
//     (err, results) => {
//       if (err) throw err;
//       res.redirect("/clients");
//     }
//   );
// });

module.exports = router;
