//require("dotenv").config();
const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "crudDemo",
  password: "123456", // hardcode temporarily to verify
  port: 5432,
});

module.exports = pool;
