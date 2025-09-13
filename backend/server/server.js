const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const voteRoutes = require("./routes/votes");

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/votes", voteRoutes);

mongoose.connect(process.env.MONGO_URI)
  .then(() => app.listen(5000, () => console.log(`Server running on port http://127.0.0.1:5000/`)))
  .catch(err => console.error(err));
