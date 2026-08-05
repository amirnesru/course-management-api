const express = require("express");
const router = express.Router();

const {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
} = require("../controllers/userController");

const userValidator = require("../validators/userValidator");
const validationMiddleware = require("../middleware/validationMiddleware");


router.post(
  "/",
  userValidator,
  validationMiddleware,
  createUser
);

router.get("/", getUsers);

router.get("/:id", getUserById);

router.put("/:id", updateUser);

router.delete("/:id", deleteUser);


module.exports = router;