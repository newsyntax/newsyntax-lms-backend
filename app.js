const express = require("express");
const app = express();
const bodyparser = require("body-parser");
const authRouter = require("./routes/auth");

app.use(bodyparser.json());
app.use("/v1/api/auth/", authRouter);

// response to root and other requiests with welcome message
app.use("/", (req, res) => {
  res.send("welcome to newsyntax lms api");
});

module.exports = app;
