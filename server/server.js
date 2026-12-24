const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const foodRoutes = require("./Router/foodRoutes");

require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());


app.use("/api/food", foodRoutes);


mongoose
  .connect("mongodb+srv//devikrishnad2128046_db-user:eMXeMr9hm1PKfdLI@cluster0.x2gjkgv.mongodb.net/")
  .then(() => {
    console.log("MongoDB Connected Successfully!");

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`FoodSphere Server running on port ${PORT}`);
      console.log(`Localhost: http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.log("MongoDB Connection Error:", error.message);
  });