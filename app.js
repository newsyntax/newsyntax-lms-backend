const express = require("express");
const app = express();
const bodyparser = require("body-parser");
const authRouter = require("./routes/auth");
const usersRouter = require("./routes/users");
const coursesRouter = require("./routes/courses");
const categoreisRouter = require("./routes/categories");

app.use(bodyparser.json());
app.use("/v1/api/auth/", authRouter);
app.use("/v1/api/users/", usersRouter);
app.use("/v1/api/courses/", coursesRouter);
app.use("/v1/api/categories/", categoreisRouter);

// response to root and other requiests with welcome message
app.use("/", (req, res) => {
  res.send("welcome to newsyntax lms api");
});

module.exports = app;
