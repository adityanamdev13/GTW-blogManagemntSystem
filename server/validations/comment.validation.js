import { body } from "express-validator";

export const commentValidation = [
  body("content")
    .trim()
    .notEmpty()
    .withMessage("Comment content is required")
    .isLength({ min: 1, max: 1000 })
    .withMessage("Comment must be between 1 and 1000 characters"),

  body("blogId")
    .notEmpty()
    .withMessage("Blog ID is required")
    .isMongoId()
    .withMessage("Invalid Blog ID"),

  body("parentId")
    .optional({ nullable: true, checkFalsy: true })
    .isMongoId()
    .withMessage("Invalid Parent Comment ID"),
];
