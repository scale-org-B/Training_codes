import type { Account } from '../models/account';
import { getAccount } from './accountService';

export interface FundTransferRequest {
  fromAccountId: number;
  toAccountId: number;
  amount: number;
}

export function transferFund(request: FundTransferRequest): Account | undefined {
  const fromAccount = getAccount(request.fromAccountId);
  const toAccount = getAccount(request.toAccountId);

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
