import { Request, Response, NextFunction } from "express";
import { HTTP_STATUS } from "../../../constants/httpConstants";
import * as loanService from "../services/loanService";
import { Loan } from "../models/loanModel";
import { successResponse } from "../models/responseModel";

/**
 * Manages requests and reponses to retrieve all loans
 * @param req - The express Request
 * @param res  - The express Response
 * @param next - The express middleware chaining function
 */
export const getAllLoans = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const loans: Loan[] = await loanService.getAllLoans();
        res.status(HTTP_STATUS.OK).json(
            successResponse(loans, "Loans successfully retrieved")
        );
    } catch (error: unknown) {
        next(error);
    }
};

export const getLoanByID = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const { id } = req.params as { id: string };
        const loan: Loan = await loanService.getLoanByID(id);
        res.status(HTTP_STATUS.OK).json(
            successResponse(loan, "Loan successfully retrieved")
        );
    } catch (error: unknown) {
        if (error instanceof Error && error.message.includes("not found"))
            res.status(HTTP_STATUS.NOT_FOUND).json({
                message: error.message,
            });

        next(error);
    }
}

/**
 * Manages requests, responses, and validation to create an loan
 * @param req - The express Request
 * @param res  - The express Response
 * @param next - The express middleware chaining function
 */
export const createLoan = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        // Extract only the fields we want (destructuring)
        // const applicant: string = req.body.applicant;
        // const amount: number = req.body.amount;
        const { applicant, amount } = req.body;

        const newLoan: Loan = await loanService.createLoan({
            applicant,
            amount,
        });
        res.status(HTTP_STATUS.CREATED).json(
            successResponse(newLoan, "Loan created successfully")
        );
    } catch (error: unknown) {
        next(error);
    }
};

/**
 * Manages requests and responses to update an loan
 * @param req - The express Request
 * @param res  - The express Response
 * @param next - The express middleware chaining function
 */
export const updateLoan = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        // const id: string = req.params.id;
        const { id } = req.params as { id: string };

        // Extract update fields
        const { status } = req.body;

        // create the update loan object with the fields to be updated
        const updatedLoan: Loan = await loanService.updateLoan(id, {
            status,
        });

        res.status(HTTP_STATUS.OK).json(
            successResponse(updatedLoan, "Loan updated successfully")
        );
    } catch (error: unknown) {
        if (error instanceof Error && error.message.includes("not found"))
            res.status(HTTP_STATUS.NOT_FOUND).json({
                message: error.message,
            });

        next(error);
    }
};

/**
 * Manages requests and responses to delete an loan
 * @param req - The express Request
 * @param res  - The express Response
 * @param next - The express middleware chaining function
 */
export const deleteLoan = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const { id } = req.params as { id: string };

        await loanService.deleteLoan(id);
        res.status(HTTP_STATUS.OK).json(
            successResponse(undefined, "Loan successfully deleted")
        );
    } catch (error: unknown) {
        if (error instanceof Error && error.message.includes("not found"))
            res.status(HTTP_STATUS.NOT_FOUND).json({
                message: error.message,
            });

        next(error);
    }
};