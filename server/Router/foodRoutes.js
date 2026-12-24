const express = require("express");

const router = express.Router();

const {
  addFood,
  getAllFoods,
  getFoodById,
  updateFood,
  deleteFood,
  searchFood,
} = require("../Controller/foodController");

// Add Food
router.post("/add", addFood);

// Get All Foods
router.get("/", getAllFoods);

// Search Food
router.get("/search", searchFood);

// Get Single Food
router.get("/:id", getFoodById);

// Update Food
router.put("/:id", updateFood);

// Delete Food
router.delete("/:id", deleteFood);

module.exports = router;