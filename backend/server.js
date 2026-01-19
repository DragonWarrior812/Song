require("dotenv").config();
const express = require("express");
const cors = require("cors");

const songRoutes = require("./routes/songs");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/songs", songRoutes);

app.listen(process.env.PORT, () =>
  console.log(`Backend running on port ${process.env.PORT}`)
);
