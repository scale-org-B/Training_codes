import type { Account } from "../models/account";

let accounts: Account[] = [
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
export function getAccounts(): Account[] {
  return accounts;
}

// Get account by ID
export function getAccount(id: number): Account | undefined {
  return accounts.find(account => account.id === id);
}

// Deposit
export function deposit(id: number, amount: number): Account | undefined {
  const account = accounts.find(acc => acc.id === id);

  if (!account) {
    return undefined;
  }

  account.balance += amount;
  return account;
}

// Withdraw
export function withdraw(id: number, amount: number): Account | undefined {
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