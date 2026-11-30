import { body } from "express-validator";

export const registerValidator = [
  body("display_name")
    .exists({ checkFalsy: true })
    .withMessage("نام نمایشی اجباری است.")
    .bail()
    .isString()
    .withMessage("نام نمایشی باید رشته باشد.")
    .bail()
    .trim()
    .isLength({ min: 3, max: 30 })
    .withMessage("نام نمایشی باید بین ۳ تا ۳۰ کاراکتر باشد."),

  body("email")
    .exists({ checkFalsy: true })
    .withMessage("ایمیل اجباری است.")
    .bail()
    .isString()
    .withMessage("ایمیل باید رشته باشد.")
    .bail()
    .trim()
    .normalizeEmail()
    .isEmail()
    .withMessage("ایمیل باید با فرمت صحیح باشد."),

  body("password")
    .exists({ checkFalsy: true })
    .withMessage("پسورد اجباری است.")
    .bail()
    .isString()
    .withMessage("پسورد باید رشته باشد.")
    .bail()
    .isLength({ min: 6 })
    .withMessage("پسورد باید حداقل ۶ کاراکتر باشد."),
];

export const loginValidator = [
  body("email")
    .exists({ checkFalsy: true })
    .withMessage("ایمیل اجباری است.")
    .bail()
    .isString()
    .withMessage("ایمیل باید رشته باشد.")
    .bail()
    .trim()
    .normalizeEmail()
    .isEmail()
    .withMessage("ایمیل باید با فرمت صحیح باشد."),

  body("password")
    .exists({ checkFalsy: true })
    .withMessage("پسورد اجباری است.")
    .bail()
    .isString()
    .withMessage("پسورد باید رشته باشد.")
    .bail()
    .isLength({ min: 6 })
    .withMessage("پسورد باید حداقل ۶ کاراکتر باشد."),
];
