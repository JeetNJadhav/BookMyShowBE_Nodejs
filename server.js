const express = require("express");
const app = express();
require("dotenv").config();
const cors = require("cors");
const dbConfig = require("./config/db");
const userRoutes = require("./routes/userRoutes");

dbConfig();

app.use(cors());
app.use(express.json());

app.use("/api/user", userRoutes);

app.listen(8081, () => {
  console.log("Server is Running");
});
