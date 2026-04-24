const express = require("express");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Route
const bfhlRoute = require("./routes/bfhl");
app.use("/bfhl", bfhlRoute);

// Port
const PORT = 5000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});