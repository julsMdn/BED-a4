import * as loanService from "../src/api/v1/services/loanService";
import * as firestoreRepository from "../src/api/v1/repositories/firestoreRepository";
import { Loan } from "../src/api/v1/models/loanModel";
import { string } from "joi";
import { DocumentData } from "firebase-admin/firestore";

// Mock the repository module
// jest.mock replaces the entire module with an auto-mocked version
jest.mock("../src/api/v1/repositories/firestoreRepository");

describe("Loan Service", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it("should create a loan successfully", async () => {
        // Arrange
        const mockLoanData: {
            applicant: string;
            amount: number;
            status: string;
        } = {
            applicant: "John Doe",
            amount: 50000,
            status: "pending",
        };
        const mockDocumentId: string = "LOAN0001";

        (firestoreRepository.createDocument as jest.Mock).mockResolvedValue(
            mockDocumentId
        );

        // Act
        const result: Loan = await loanService.createLoan(mockLoanData);

        // Assert
        expect(firestoreRepository.createDocument).toHaveBeenCalledWith(
            "loans",
            expect.objectContaining({
                applicant: mockLoanData.applicant,
                amount: mockLoanData.amount,
                status: mockLoanData.status,
                createdAt: expect.any(String),
            }),
            mockDocumentId,
        );
        expect(result.id).toBe(mockDocumentId);
        expect(result.applicant).toBe(mockLoanData.applicant);
    });

    it("should update an loan successfully", async () => {
        // Arrange
        const mockDocumentId: string = "LOAN0001";
        const mockLoan = {
            id: mockDocumentId,
            applicant: "Test Loan",
            amount: 50000,
            status: "pending",
            createdAt: new Date().toISOString(),
        };

        const mockUpdatedLoan: Partial<Pick<Loan, "status">> = {
            status: "approved",
        };

        (firestoreRepository.getDocumentById as jest.Mock).mockResolvedValue({
            id: mockDocumentId,
            data: (): DocumentData => ({
                ...mockLoan,
            }),
        });

        (firestoreRepository.updateDocument as jest.Mock).mockResolvedValue(
            undefined
        );

        // Act
        const result : Loan = await loanService.updateLoan(mockDocumentId, mockUpdatedLoan);

        // Assert
        expect(firestoreRepository.getDocumentById).toHaveBeenCalledWith("loans", mockDocumentId);
        expect(firestoreRepository.updateDocument).toHaveBeenCalledWith(
            "loans",
            mockDocumentId,
            expect.objectContaining({
                ...mockLoan,
                status: mockUpdatedLoan.status,
                createdAt: expect.any(String),
            }),
        );

        expect(result.id).toBe(mockDocumentId);
        expect(result.status).toBe(mockUpdatedLoan.status);
    });

    it("should delete a loan successfully", async () => {
        // Arrange
        const mockDocumentId: string = "LOAN0001";
        const mockLoan: Loan = {
            id: mockDocumentId,
            applicant: "Test Loan",
            amount: 50000,
            status: "pending",
            createdAt: new Date().toISOString(),
        };

        // jest.spyOn creates a mock for a specific method/function on an object, in our example the loanService
        jest.spyOn(loanService, "getLoanByID").mockResolvedValue(mockLoan);

        // jest.Mock replaces the auto-mocked version with our specific mocked implementation
        (firestoreRepository.deleteDocument as jest.Mock).mockResolvedValue(
            undefined
        );

        // Act
        await loanService.deleteLoan(mockDocumentId);

        // Assert
        expect(loanService.getLoanByID).toHaveBeenCalledWith(mockDocumentId);
        expect(firestoreRepository.deleteDocument).toHaveBeenCalledWith(
            "loans",
            mockDocumentId
        );
    });
});
