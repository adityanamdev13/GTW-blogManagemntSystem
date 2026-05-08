import { body } from "express-validator";

export const blogValidation = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Title is required")
    .isLength({ min: 1, max: 200 })
    .withMessage("Title must be between 1 and 200 characters"),

  body("description")
    .trim()
    .notEmpty()
    .withMessage("Description is required"),

  body("tags")
    .optional()
    .isArray()
    .withMessage("Tags must be an array of strings"),
];
