"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const accountController_1 = require("../controllers/accountController");
const router = (0, express_1.Router)();
router.get("/", accountController_1.getAllAccounts);
router.post("/deposit", accountController_1.depositAmount);
router.post("/withdraw", accountController_1.withdrawAmount);
exports.default = router;
//# sourceMappingURL=accountRoutes.js.map