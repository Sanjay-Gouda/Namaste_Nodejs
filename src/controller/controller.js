// import User from '../model/User' // Import the User model

const User = require("../models/user");
const { validateSignupData } = require("../utils/validator");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const MY_SECRET_TOKEN = process.env.JWT_SECRET

const signup = async (req, res) => {
  try {
    validateSignupData(req.body);
    const { firstName, lastName, email, password, age, gender } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10); // Hash the password with a salt round of 10

    /* create a new instance of User Modal */
    const newUser = new User({
      firstName: firstName,
      lastName: lastName,
      email: email,
      password: hashedPassword,
      age: age,
      gender: gender,
    });

    // Here you would typically save the user data to the database
    // For demonstration, we will just send a success response

    await newUser.save();

    res.status(201).send({
      status: "success",
      message: "User created successfully",
    });
  } catch (err) {
    console.error("Error creating user", err);
    res.status(500).send({
      status: "error",
      message: "Error creating user",
    });
  }
};

const login = async (req, res) => {
  try {
    // Implement login logic here
    const { email, password } = req.body;

    //find user by email
    const user = await User.findOne({ email: email });

    const isPasswordValid = await user.validatePassword(password); // Validate the provided password against the hashed password stored in the database using the method defined in the User model
    const token =  user.generateJWTToken(); // Generate a JWT token for the user using the method defined in the User model

    if (isPasswordValid) {
      res.cookie("token", token);
      res.status(200).send({
        status: "success",
        message: "Login successful",
      });
    } else {
      res.status(401).send({
        status: "error",
        message: "Invalid email or password",
      });
    }
  } catch (err) {
    res.status(500).send({
      status: "error",
      message: "Error logging in",
    });
  }
};

const feeds = async (req, res) => {
  try {

    const allUsers = await User.find(); // Fetch all users from the database
    res.status(200).send({
      status: "success",
      data: allUsers,
    });
  } catch (err) {
    console.error("Error fetching users", err);
    res.status(500).send({
      status: "error",
      message: "Error fetching users",
    });
  }
};

const deleteUser = async (req, res) => {
  try {
    const userId = req.user;
    await User.findByIdAndDelete(userId); // Delete the user with the given ID from the database
    res.status(200).send({
      status: "success",
      message: "User deleted successfully",
    });
  } catch (err) {
    res.status(500).send({
      status: "error",
      message: "Error deleting user",
    });
  }
};

const findUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    res.status(200).send({
      status: "success",
      data: user,
    });
  } catch (err) {
    res.status(500).send({
      status: "error",
      message: "Error fetching user",
    });
  }
};

const updateUser = async (req, res) => {
  try {
    const userId = req.params.id;
    const updatedData = req.body;
    const updatedUser = await User.findByIdAndUpdate(userId, updatedData, {
      returnDocument: "after",
      runValidators: true,
    });

    res.status(200).send({
      status: "success",
      data: updatedUser,
    });
  } catch (err) {
    console.error("Error updating user", err);
    res.status(500).send({
      status: "error",
      message: "Error updating user",
    });
  }
};

module.exports = {
  signup,
  feeds,
  deleteUser,
  findUserById,
  updateUser,
  login,
};
