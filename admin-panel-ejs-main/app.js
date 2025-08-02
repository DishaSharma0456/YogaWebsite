
const bodyParser = require("body-parser");
const express = require("express");
const connection = require("./utils/database");
const classRoutes = require("./routes/classRoutes");
const contactRoutes = require("./routes/contactRoutes");
const instructorRoutes = require("./routes/instructorRoutes");
const user_classRoutes = require("./routes/user_classRoutes");
const clientRoutes = require("./routes/clientRoutes");
const aboutusRoutes = require("./routes/aboutusRoutes");
const cors=require("cors");
const app = express();
app.use(express.json());
app.use(cors());

connection.connect((err) => {
  if (err) throw err;
  console.log("connected to database");
});

app.use(bodyParser.urlencoded({ extended: true }));
app.set("view engine", "ejs");

// Routes
app.use("/class", classRoutes);
app.use("/contact", contactRoutes);
app.use("/instructor", instructorRoutes);
app.use("/user_class", user_classRoutes);
app.use("/clients", clientRoutes);
app.use("/aboutus", aboutusRoutes);

// Root route
app.get("/", (req, res) => {
  console.log("home");
  res.send("home");
});

app.listen(8000, () => {
  console.log("app running on port 8000");
});
