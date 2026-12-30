"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.transferFund = transferFund;
const accountService_1 = require("./accountService");
function transferFund(request) {
    const fromAccount = (0, accountService_1.getAccount)(request.fromAccountId);
    const toAccount = (0, accountService_1.getAccount)(request.toAccountId);
    if (!fromAccount || !toAccount) {
        return undefined;
    }
    if (request.amount <= 0 || request.amount > fromAccount.balance) {
        return undefined;
    }
    fromAccount.balance -= request.amount;
    toAccount.balance += request.amount;
    return fromAccount;
}
//# sourceMappingURL=fundTransfer.service.js.map