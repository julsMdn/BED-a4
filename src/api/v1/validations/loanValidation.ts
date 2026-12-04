import Joi from "joi";
import { RequestSchema } from "../middleware/validate";

const validStatus: string[] = ["pending", "under_review", "flagged"]

/**
 * Item schema organised by request type
 */
export const loanSchemas: Record<string, RequestSchema> = {
    // POST /api/v1/loans - Create new Loan
    create: {
        body: Joi.object({
            applicant: Joi.string().required().messages({
                "any.required": "\"applicant\" is required",
                "string.empty": "\"applicant\" cannot be empty",
            }),
            amount: Joi.number().required().greater(1).messages({
                "any.required": "\"amount\" is required",
                "number.empty": "\"amount\" cannot be empty",
                "number.greater": "\"amount\" must be greater than or equal to \"1\"",
            }),
            status: Joi.string().optional().valid(...validStatus).messages({
                "string.valid": "\"status\" must be one of [pending, under_review, flagged]"
            }),
        }),
    },

    // GET /api/v1/loans/:id - Get Loan by ID
    getByID: {
        params: Joi.object({
            id: Joi.string().required().messages({
                "any.required": "Loan ID is required",
                "string.empty": "Loan ID cannot be empty"
            }),
        }),
    },

    // PUT /api/v1/loans/:id - Update Loan
    update: {
        params: Joi.object({
            id: Joi.string().required().messages({
                "any.required": "Loan ID is required",
                "string.empty": "Loan ID cannot be empty",
            }),
        }),
        body: Joi.object({
            status: Joi.string().optional().valid(...validStatus).messages({
                "string.valid": "\"status\" must be one of [pending, under_review, flagged]"
            }),
        }),
    },
};
