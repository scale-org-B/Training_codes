"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAccounts = getAccounts;
exports.getAccount = getAccount;
exports.deposit = deposit;
exports.withdraw = withdraw;
let accounts = [
    {
        id: 101,
        accountHolderName: "Monika",
        accountNumber: "ACC1001",
        balance: 50000
    },
    {
        id: 102,
        accountHolderName: "Rahul",
        accountNumber: "ACC1002",
        balance: 30000
    }
];
// Get all accounts
function getAccounts() {
    return accounts;
}
// Get account by ID
function getAccount(id) {
    return accounts.find(account => account.id === id);
}
// Deposit
function deposit(id, amount) {
    const account = accounts.find(acc => acc.id === id);
    if (!account) {
        return undefined;
    }
    account.balance += amount;
    return account;
}
// Withdraw
function withdraw(id, amount) {
    const account = accounts.find(acc => acc.id === id);
    if (!account) {
        return undefined;
    }
    if (amount > account.balance) {
        return undefined;
    }
    account.balance -= amount;
    return account;
}
//# sourceMappingURL=accountService.js.map