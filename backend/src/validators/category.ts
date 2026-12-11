import { body, query } from "express-validator";

export const createCategoryValidator = [
    body("name")
        .isString()
        .withMessage("name is required")
        .bail()
        .trim()
        .notEmpty()
        .withMessage("name is required")
        .isLength({ max: 255 })
        .withMessage("name must contain at most 255 characters"),
    body("description")
        .isString()
        .withMessage("description is required")
        .bail()
        .trim()
        .notEmpty()
        .withMessage("description is required"),
];

export const categoryPaginationValidator = [
    query("page").optional()
        .isInt({ min: 1, max: Number.MAX_SAFE_INTEGER })
        .withMessage("page must be a positive integer"),
    query("limit").optional()
        .isInt({ min: 1, max: Number.MAX_SAFE_INTEGER })
        .withMessage("limit must be a positive integer"),
];
