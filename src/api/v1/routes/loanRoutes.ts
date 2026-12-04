import express, { Router } from "express";
import { validateRequest } from "../middleware/validate";
import { loanSchemas } from "../validations/loanValidation";
import * as loanController from "../controllers/loanController";
import authenticate from "../middleware/authenticate";
import isAuthorized from "../middleware/authorize";

const router: Router = express.Router();

// "/api/v1/loans" prefixes all below routes
router.get(
    "/",
    authenticate,
    loanController.getAllLoans
);
router.get(
    "/:id",
    authenticate,
    validateRequest(loanSchemas.getByID),
    loanController.getLoanByID
);
router.post(
    "/",
    authenticate,
    isAuthorized({hasRole: ["admin", "manager"]}),
    validateRequest(loanSchemas.create),
    loanController.createLoan
);
router.put(
    "/:id",
    authenticate,
    isAuthorized({hasRole: ["admin", "manager"]}),
    validateRequest(loanSchemas.update),
    loanController.updateLoan
);
router.delete(
    "/:id",
    authenticate,
    isAuthorized({hasRole: ["admin"]}),
    loanController.deleteLoan
)

export default router;
