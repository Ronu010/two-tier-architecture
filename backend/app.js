const express = require("express");
const mysql = require("mysql");

const app = express();
const port = 3001;

// MySQL connection (we will set these env variables later)
const db = mysql.createConnection({
  host: process.env.MYSQL_HOST || "localhost",
  user: process.env.MYSQL_USER || "root",
  password: process.env.MYSQL_PASSWORD || "",
  database: process.env.MYSQL_DB || "testdb",
});

app.get("/", (req, res) => {
  res.send("Backend is running successfully!");
});

app.listen(port, () => {
  console.log(`Backend service running on port ${port}`);
});
