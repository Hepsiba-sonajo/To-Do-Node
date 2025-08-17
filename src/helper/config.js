
const dotenv = require("dotenv");
const path = require("path");

dotenv.config({
    path: path.resolve(__dirname, `.env`),
  });

  const config = {
PORT : process.env.PORT || 7000,
TOKEN_SECRET_KEY: process.env.TOKEN_SECRET_KEY || "WorkHard",
TOKEN_EXPIRY: process.env.TOKEN_EXPIRY || "24h",


  }
 

module.exports = {config}  