const { body } = require("express-validator");

const userValidator = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ min: 3 })
    .withMessage("Name must be at least 3 characters"),

  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Please enter a valid email"),

  body("role")
    .notEmpty()
    .withMessage("Role is required")
    .isIn(["Instructor", "Student"])
    .withMessage("Role must be Instructor or Student"),
];

module.exports = userValidator;