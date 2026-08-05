const express = require("express");
const router = express.Router();

const userController = require("../controllers/userController");


// Create User
router.post("/", userController.createUser);

// Get All Users
router.get("/", userController.getUsers);

// Get User By ID
router.get("/:id", userController.getUserById);

// Update User
router.patch("/:id", userController.updateUser);

// Delete User
router.delete("/:id", userController.deleteUser);


module.exports = router;