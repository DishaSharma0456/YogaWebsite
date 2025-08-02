const mysql = require("mysql2");

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Root",
  database: "yogaclasses",
});

module.exports = connection;
