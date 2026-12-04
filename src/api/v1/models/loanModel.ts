/**
 * Represents an event created
 */
export interface Loan {
    id: string;
    applicant: string;
    amount: number;
    status: string;
    createdAt: string;
}