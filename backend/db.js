const sql = require("mssql");
require("dotenv").config();

const config = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: process.env.DB_SERVER || "localhost",
  port: Number(process.env.DB_PORT || 1433),
  database: process.env.DB_NAME || "QuanLyChiTieu",
  options: {
    encrypt: false,
    trustServerCertificate: true,
  },
};

const poolPromise = new sql.ConnectionPool(config)
  .connect()
  .then((pool) => {
    console.log("Da ket noi SQL Server:", config.database);
    return pool;
  })
  .catch((err) => {
    console.error(
      `Loi ket noi SQL Server (${config.server}:${config.port}):`,
      err.message,
    );
    process.exit(1);
  });

module.exports = { sql, poolPromise };
