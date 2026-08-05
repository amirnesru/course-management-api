const { body } = require("express-validator");

const courseValidator = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Title is required")
    .isLength({ min: 3 })
    .withMessage("Title must be at least 3 characters"),

  body("description")
    .trim()
    .notEmpty()
    .withMessage("Description is required"),

  body("price")
    .notEmpty()
    .withMessage("Price is required")
    .isNumeric()
    .withMessage("Price must be a number")
    .custom((value) => {
      if (Number(value) < 0) {
        throw new Error("Price cannot be negative");
      }
      return true;
    }),

  body("instructor")
    .notEmpty()
    .withMessage("Instructor ID is required"),
];

module.exports = courseValidator;