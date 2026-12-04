import { Request, Response, NextFunction } from "express";
import { HTTP_STATUS } from "../src/constants/httpConstants";
import * as loanController from "../src/api/v1/controllers/loanController";
import * as loanService from "../src/api/v1/services/loanService";
import { Loan } from "../src/api/v1/models/loanModel";
import { mock } from "node:test";

jest.mock("../src/api/v1/services/loanService");

describe("Loan Controller", () => {
    let mockReq: Partial<Request>;
    let mockRes: Partial<Response>;
    let mockNext: NextFunction;

    // reusable mocks for any controller tests
    beforeEach(() => {
        jest.clearAllMocks();
        mockReq = { params: {}, body: {} };
        mockRes = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        };
        mockNext = jest.fn();
    });

    describe("getAllLoans", () => {
        it("should handle successful operation", async () => {
            const mockLoans: Loan[] = [
                {
                    id: "LOAN0001",
                    applicant: "John Doe",
                    amount: 50000,
                    status: "approved",
                    createdAt: new Date().toISOString()
                },
            ];
            (loanService.getAllLoans as jest.Mock).mockReturnValue(mockLoans);

            await loanController.getAllLoans(
                mockReq as Request,
                mockRes as Response,
                mockNext
            );

            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.OK);
            expect(mockRes.json).toHaveBeenCalledWith({
                message: "Loans successfully retrieved",
                status: "success",
                data: mockLoans,
            });
        });
    });

    describe("createLoan", () => {
        it("should handle successful creation", async () => {
            const mockBody = {
                applicant: "John Doe",
                amount: 50000,
            };

            const mockLoan: Loan = {
                id: "EVNT0001",
                ...mockBody,
                status: "pending",
                createdAt: new Date().toISOString(),
            };

            mockReq.body = mockBody;
            (loanService.createLoan as jest.Mock).mockReturnValue(mockLoan);

            await loanController.createLoan(
                mockReq as Request,
                mockRes as Response,
                mockNext
            );

            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.CREATED);
            expect(mockRes.json).toHaveBeenCalledWith({
                message: "Loan created successfully",
                data: mockLoan,
                status: "success",
            });
        });
    });

    describe("getLoanByID", () => {
        it("should handle successful retrieval", async () => {
            const mockLoan: Loan = {
                id: "LOAN0001",
                applicant: "John Doe",
                amount: 50000,
                status: "pending",
                createdAt: new Date().toISOString(),
            };

            mockReq.params = { id: "LOAN0001" };
            (loanService.getLoanByID as jest.Mock).mockReturnValue(mockLoan);

            await loanController.getLoanByID(
                mockReq as Request,
                mockRes as Response,
                mockNext
            );

            expect(loanService.getLoanByID).toHaveBeenCalledWith("LOAN0001");
            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.OK);
            expect(mockRes.json).toHaveBeenCalledWith({
                message: "Loan successfully retrieved",
                status: "success",
                data: mockLoan,
            });
        });
    });

    describe("updateLoan", () => {
        it("should update a loan successfully", async () => {
            const mockBody = {
                status: "approved",
            };

            const mockUpdatedLoan: Loan = {
                id: "LOAN0001",
                applicant: "John Doe",
                amount: 50000,
                status: "approved",
                createdAt: new Date().toISOString(),
            };

            mockReq.params = { id: "LOAN0001" };
            mockReq.body = mockBody;
            (loanService.updateLoan as jest.Mock).mockReturnValue(mockUpdatedLoan);

            await loanController.updateLoan(
                mockReq as Request,
                mockRes as Response,
                mockNext
            );

            expect(loanService.updateLoan).toHaveBeenCalledWith("LOAN0001", mockBody);
            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.OK);
            expect(mockRes.json).toHaveBeenCalledWith({
                message: "Loan updated successfully",
                status: "success",
                data: mockUpdatedLoan,
            });
        });

        it("should handle errors when the loan is not found", async () => {
            mockReq.params = { id: "INVALID" };
            mockReq.body = { amount: 75000 };
            (loanService.updateLoan as jest.Mock).mockImplementation(() => {
                throw new Error("Loan not found");
            });

            await loanController.updateLoan(
                mockReq as Request,
                mockRes as Response,
                mockNext
            );

            expect(mockNext).toHaveBeenCalledWith(expect.any(Error));
        });
    });

    describe("deleteLoan", () => {
        it("should handle successful deletion", async () => {
            mockReq.params = { id: "LOAN0001" };
            (loanService.deleteLoan as jest.Mock).mockReturnValue(undefined);

            await loanController.deleteLoan(
                mockReq as Request,
                mockRes as Response,
                mockNext
            );

            expect(loanService.deleteLoan).toHaveBeenCalledWith("LOAN0001");
            expect(mockRes.status).toHaveBeenCalledWith(HTTP_STATUS.OK);
            expect(mockRes.json).toHaveBeenCalledWith({
                message: "Loan successfully deleted",
                data: undefined,
                status: "success",
            });
        });

        it("should handle errors when the loan is not found", async () => {
            mockReq.params = { id: "INVALID" };
            (loanService.deleteLoan as jest.Mock).mockImplementation(() => {
                throw new Error("Loan not found");
            });

            await loanController.deleteLoan(
                mockReq as Request,
                mockRes as Response,
                mockNext
            );

            expect(loanService.deleteLoan).toHaveBeenCalledWith("INVALID");
            expect(mockNext).toHaveBeenCalledWith(expect.any(Error));
            expect(mockRes.json).toHaveBeenCalled();
        });
    });
});
