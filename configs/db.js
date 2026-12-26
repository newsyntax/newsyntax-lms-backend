const mongoose = require("mongoose");
mongoose
  .connect(process.env.DB_URI)
  .then(console.log("MongoDB Connected"))
  .catch((error) => console.log(error));
