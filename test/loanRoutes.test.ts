import request from "supertest";
import app from "../src/app";
import * as loanController from "../src/api/v1/controllers/loanController";
import { HTTP_STATUS } from "../src/constants/httpConstants";

jest.mock("../src/api/v1/middleware/authenticate", () => ({
    __esModule: true,
    default: jest.fn((req, res, next) => next()),
}));

jest.mock("../src/api/v1/middleware/authorize", () => ({
    __esModule: true,
    default: jest.fn(() => (req: any, res: any, next: any) => next()),
}));

jest.mock("../src/api/v1/controllers/loanController", () => ({
    getAllLoans: jest.fn((req, res) => res.status(HTTP_STATUS.OK).send()),
    getLoanByID: jest.fn((req, res) => res.status(HTTP_STATUS.OK).send()),
    createLoan: jest.fn((req, res) => res.status(HTTP_STATUS.CREATED).send()),
    updateLoan: jest.fn((req, res) => res.status(HTTP_STATUS.OK).send()),
    deleteLoan: jest.fn((req, res) => res.status(HTTP_STATUS.OK).send()),
}));

describe("Loan Routes", () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    describe("GET /api/v1/loans/", () => {
        it("should call getAllLoans controller", async () => {
            await request(app).get("/api/v1/loans/");
            expect(loanController.getAllLoans).toHaveBeenCalled();
        });
    });

    describe("GET /api/v1/loans/:id", () => {
        it("should call getLoanByID controller", async () => {
            await request(app).get("/api/v1/loans/LOAN0001");
            expect(loanController.getLoanByID).toHaveBeenCalled();
        });
    });

    describe("POST /api/v1/loans/", () => {
        it("should call createLoan controller with valid data", async () => {
            const mockLoan = {
                applicant: "John Doe",
                amount: 50000,
            }; 

            await request(app).post("/api/v1/loans/").send(mockLoan);
            expect(loanController.createLoan).toHaveBeenCalled();
        });
    });

    describe("PUT /api/v1/loans/:id", () => {
        it("should call updateLoan controller with valid data", async () => {
            const mockLoan = {
                status: "approved",
            }; 

            await request(app).put("/api/v1/loans/LOAN0001").send({ status: "under_review" });
            expect(loanController.updateLoan).toHaveBeenCalled();
        });
    });

    describe("DELETE /api/v1/loans/:id", () => {
        it("should call deleteLoan controller with valid data", async () => {
            await request(app).delete("/api/v1/loans/LOAN0001");
            expect(loanController.deleteLoan).toHaveBeenCalled();
        });
    });
})