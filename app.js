require("dotenv").config();
const express = require("express");
const path = require("path");
require("dotenv").config();   // ✅ REQUIRED

const app = express();
const port = process.env.PORT || 2520;

// body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// database connection
const connect = require("./configs/database");

// static files
app.use(express.static(path.join(__dirname, "public"))); // ✅ safer

// view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views")); // ✅ explicit

// ================= ROUTES =================

// Navigation (pages)
app.get("/index", (req, res) => {
  res.render("index");
});

app.get("/fare_estimate", (req, res) => {
  res.render("fare_estimate");
});

app.get("/packer_mover", (req, res) => {
  res.render("packer_mover");
});

app.get("/for_enterprise", (req, res) => {
  res.render("for_enterprise");
});

// Controllers (APIs)
const estimateController = require("./controller/estimate.controller");
app.use("/index", estimateController);

const packerController = require("./controller/packermover.controller");
app.use("/packer_mover", packerController);

const driverController = require("./controller/driverpartner.controller");
app.use("/", driverController);

const enterpriseController = require("./controller/enterprise.controller");
app.use("/added", enterpriseController);


// ================= SERVER START =================
const start = async () => {
  try {
    await connect(); // ✅ DB first
    app.listen(port, () => {
  console.log(`🚀 Server running on port ${port}`);
  console.log(`🌐 Open in browser: http://localhost:${port}/index`);
});
  } catch (err) {
    console.error("❌ Database connection failed:", err);
  }
};

start();
