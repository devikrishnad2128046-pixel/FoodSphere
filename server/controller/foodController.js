const Food = require("../Model/foodModel");

// Add Food
const addFood = async (req, res) => {
  try {
    const newFood = new Food(req.body);

    await newFood.save();

    res.status(201).json({
      success: true,
      message: "Food Added Successfully",
      food: newFood,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Foods
const getAllFoods = async (req, res) => {
  try {
    const foods = await Food.find();

    res.status(200).json({
      success: true,
      foods,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Single Food
const getFoodById = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);

    if (!food) {
      return res.status(404).json({
        message: "Food Not Found",
      });
    }

    res.status(200).json({
      success: true,
      food,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Update Food
const updateFood = async (req, res) => {
  try {
    const food = await Food.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!food) {
      return res.status(404).json({
        message: "Food Not Found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Food Updated Successfully",
      food,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete Food
const deleteFood = async (req, res) => {
  try {
    const food = await Food.findByIdAndDelete(req.params.id);

    if (!food) {
      return res.status(404).json({
        message: "Food Not Found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Food Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Search Food
const searchFood = async (req, res) => {
  try {
    const { name } = req.query;

    const foods = await Food.find({
      foodName: {
        $regex: name || "",
        $options: "i",
      },
    });

    res.status(200).json({
      success: true,
      foods,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  addFood,
  getAllFoods,
  getFoodById,
  updateFood,
  deleteFood,
  searchFood,
};