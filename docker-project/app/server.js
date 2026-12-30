// Simple Express app connecting to Postgres
const express = require("express");
const { Pool } = require("pg");

const app = express();
const port = 3000;

// Database connection (matches docker-compose.yml)
const pool = new Pool({
  user: "user",
  host: "db", // service name in docker-compose
  database: "mydb",
  password: "password",
  port: 5432,
});

app.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.send(`Hello from Node.js! DB time: ${result.rows[0].now}`);
  } catch (err) {
    res.send("Error connecting to DB: " + err);
  }
});

app.listen(port, () => {
  console.log(`App running on port ${port}`);
});
