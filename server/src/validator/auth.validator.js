import { body } from "express-validator";

export const registerValidator = [
  body("display_name")
    .exists({ checkFalsy: true })
    .withMessage("Display name is required")
    .bail()
    .isString()
    .withMessage("Display name must be a string")
    .bail()
    .trim()
    .isLength({ min: 3, max: 30 })
    .withMessage("Display name must be between 3 and 30 characters"),

  body("email")
    .exists({ checkFalsy: true })
    .withMessage("Email is required")
    .bail()
    .isString()
    .withMessage("Email must be a string")
    .bail()
    .trim()
    .normalizeEmail()
    .isEmail()
    .withMessage("Email must be a valid email"),

  body("password")
    .exists({ checkFalsy: true })
    .withMessage("Password is required")
    .bail()
    .isString()
    .withMessage("Password must be a string")
    .bail()
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),
];

export const loginValidator = [
  body("email")
    .exists({ checkFalsy: true })
    .withMessage("Email is required")
    .bail()
    .isString()
    .withMessage("Email must be a string")
    .bail()
    .trim()
    .normalizeEmail()
    .isEmail()
    .withMessage("Email must be a valid email"),

  body("password")
    .exists({ checkFalsy: true })
    .withMessage("Password is required")
    .bail()
    .isString()
    .withMessage("Password must be a string")
    .bail()
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),
];
