const dotenv = require("dotenv");
dotenv.config({ path: "./config.env" });
const app = require("./app.js");
const mongoose = require("mongoose");
console.log(process.env.NODE_ENV);
const DB = process.env.DATABASE.replace(
  "<PASSWORD>",
  process.env.DATABASE_PASSWORD
);

mongoose.connect(DB, {}).then(() => {
  console.log("DB connected successfully");
});

const server = app.listen(5500, () => {
  console.log("Server is listinig on port 5500");
});
